"use client";
import { useState, useEffect } from "react";
import supabase from "@/lib/supabase";
import PayButton from "@/razorpay/pay-button";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/LoadingScreen";
import { toast } from "sonner";

type Ride = {
  ride_id: string;
  ride_name: string;
  description: string;
  price: number;
  duration_minutes: number;
  available: boolean;
};

type Booking = {
  ride_id: string;
  booking_date: string;
  start_time: string;
  end_time: string;
};



const fetchRides = async () => {
  const { data, error } = await supabase
    .from("rides")
    .select("*")
    .eq("available", true);

  if (error) throw error;
  return data as Ride[];
};


export default function PackagesSection() {
  const { data: rides, isLoading } = useQuery({
    queryKey: ["rides"],
    queryFn: fetchRides,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  type PaymentMethod = "dummy" | "razorpay";

  // booking modal states
  const [openBooking, setOpenBooking] = useState(false);
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [location, setLocation] = useState("Mangaluru");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("dummy");
  const [successOpen, setSuccessOpen] = useState(false);

  const [bookedSlots, setBookedSlots] = useState<Booking[]>([]);
  const [userId, setUserId] = useState<string>("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user?.id) setUserId(data.user.id);
    })();
  }, []);

  const handleOpenBooking = (ride: Ride) => {
    setSelectedRide(ride);
    setName("");
    setPhone("");
    setEmail("");
    setDob("");
    setLocation("Mangaluru");
    setDate("");
    setTime("");
    setPeople(1);
    setPaymentMethod("dummy");
    setBookedSlots([]);
    setOpenBooking(true);
  };

  // Updated checkSlotConflict to include location
  const checkSlotConflict = async (
    rideId: string,
    bookingDate: string,
    startTime: string,
    endTime: string,
    location: string
  ): Promise<boolean> => {
    const { data, error } = await supabase
      .from("bookings")
      .select("start_time, end_time")
      .eq("ride_id", rideId)
      .eq("booking_date", bookingDate)
      .eq("location", location);

    if (error) {
      console.error(error);
      return true;
    }

    return (
      data?.some(
        (b: Booking) =>
          (startTime >= b.start_time && startTime < b.end_time) ||
          (endTime > b.start_time && endTime <= b.end_time) ||
          (startTime <= b.start_time && endTime >= b.end_time)
      ) ?? false
    );
  };

  const handleBookingAfterPayment = async () => {
    if (!name || !phone || !email || !dob || !selectedRide || !date || !time) {
      alert("Please fill all required fields");
      return;
    }

    const [hours, minutes] = time.split(":").map(Number);
    const end = new Date();
    end.setHours(hours, minutes + selectedRide.duration_minutes);
    const end_time = `${end.getHours().toString().padStart(2, "0")}:${end
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

    // Check if the selected slot conflicts with an existing booking
    const conflict = await checkSlotConflict(
      selectedRide.ride_id,
      date,
      time,
      end_time,
      location
    );
    if (conflict) {
      toast.error(
        "The selected time slot is already booked. Please choose a different time."
      );
      return;
    }

    const { error } = await supabase.from("bookings").insert([
      {
        ride_id: selectedRide.ride_id,
        booking_date: date,
        start_time: time,
        end_time,
        status: "confirmed",
        payment_status: "paid",
        user_id: userId,
        name: name,
        phone: phone,
        email: email,
        dob: dob,
        people: people,
        payment_method: paymentMethod,
        location: location,
      },
    ]);

    if (error) {
      console.error(error);
      toast.error("Booking failed. Try again.");
      return;
    }

    setOpenBooking(false);
    setSuccessOpen(true);
  };

  if (isLoading) return <LoadingScreen text="Loading rides..." />;

  return (
    <section
      id="packages"
      className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
            Our Racing Packages
          </h2>
          <p className="text-xl text-gray-300">
            Choose your preferred racing experience
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rides?.map((ride) => (
            <div
              key={ride.ride_id}
              onClick={() => handleOpenBooking(ride)}
              className="bg-gradient-to-b from-gray-800/80 to-gray-900/80 p-8 rounded-xl hover:scale-105 transition-all duration-300 shadow-xl cursor-pointer border border-gray-700/50 hover:border-red-500/50 backdrop-blur-sm group"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold group-hover:text-red-400 transition-colors text-white">
                  {ride.ride_name}
                </h3>
                <p className="text-gray-300">{ride.description}</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  ₹{ride.price}
                </p>
                <p className="text-sm text-gray-400 flex items-center gap-2">
                  <span className="text-red-400">⏱</span>
                  {ride.duration_minutes} minutes
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Modal */}
        {openBooking && selectedRide && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-8 w-full max-w-lg text-white border border-gray-800 shadow-2xl relative">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white hover:scale-110 transition-all"
                onClick={() => setOpenBooking(false)}
              >
                ✖
              </button>

              {userId ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent mb-2">
                      Book {selectedRide.ride_name}
                    </h2>
                    <p className="text-gray-400">{selectedRide.description}</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-400">Base Price</p>
                        <p className="text-xl font-bold text-red-400">
                          ₹{selectedRide.price}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Total Amount</p>
                        <p className="text-xl font-bold text-green-400">
                          ₹{selectedRide.price * people}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-500 flex items-center gap-2">
                      <span className="text-red-400">⏱</span>
                      {selectedRide.duration_minutes} minutes duration
                    </div>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    >
                      <option value="Mangaluru">Mangaluru</option>
                      <option value="Bangalore">Bangalore</option>
                    </select>

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      />
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      />
                    </div>

                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                        className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      >
                        <option value="dummy">Dummy Payment (Test)</option>
                        <option value="razorpay">Razorpay</option>
                      </select>

                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 flex items-center justify-between">
                      <span className="text-gray-300">Number of People</span>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setPeople((p) => Math.max(1, p - 1))}
                          className="w-8 h-8 flex items-center justify-center bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-lg font-bold text-white min-w-[20px] text-center">
                          {people}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPeople((p) => p + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent mb-4">
                    {selectedRide.ride_name}
                  </h2>
                  <p className="text-xl font-bold text-red-400 mb-6">
                    ₹{selectedRide.price}
                  </p>
                </div>
              )}

              {/* ✅ Conflict check BEFORE Razorpay */}
              <PayButton
                rideId={selectedRide.ride_id}
                amount={selectedRide.price * people}
                userId={userId}
                paymentMethod={paymentMethod}
                disabled={userId ? !name || !phone || !email || !dob || !date || !time : false}
                beforePayment={async () => {
                  if (!userId) return true;

                  const [hours, minutes] = time.split(":").map(Number);
                  const end = new Date();
                  end.setHours(hours, minutes + selectedRide.duration_minutes);
                  const end_time = `${end
                    .getHours()
                    .toString()
                    .padStart(2, "0")}:${end
                    .getMinutes()
                    .toString()
                    .padStart(2, "0")}`;

                  const hasConflict = await checkSlotConflict(
                    selectedRide.ride_id,
                    date,
                    time,
                    end_time,
                    location
                  );

                  if (hasConflict) {
                    toast.error(
                      "⚠️ This slot at the selected location is already booked. Please choose another time."
                    );
                    return false;
                  }
                  return true;
                }}
                onSuccess={handleBookingAfterPayment}
              />
            </div>
          </div>
        )}

        {/* Success Modal */}
        {successOpen && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md text-center">
              <h2 className="text-green-600 text-2xl font-bold mb-2">
                Booked Successfully!
              </h2>
              <p className="text-gray-600">
                Thank you for booking. We’ll contact you shortly.
              </p>
              <button
                onClick={() => setSuccessOpen(false)}
                className="mt-4 bg-red-500 text-white px-6 py-2 rounded hover:scale-105 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
