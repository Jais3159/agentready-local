// AgentReady Local — sample site actions (demo data only, stored in the browser).
// The runtime must show the visitor the booking details and get consent
// before calling website_create_booking (a write action).

const BUSINESSES = {
  salon: {
    name: "Glow Studio Salon",
    services: [
      { name: "Haircut", price_inr: 399, minutes: 45 },
      { name: "Beard trim", price_inr: 199, minutes: 20 },
    ],
    slots: [
      { day: "Saturday", time: "17:00", available: false },
      { day: "Saturday", time: "17:45", available: true },
      { day: "Saturday", time: "18:30", available: true },
    ],
  },
  restaurant: {
    name: "THE AVENRY (sample concept)",
    services: [
      { name: "Veg dinner for 4", price_inr: 1800, minutes: 90 },
      { name: "Table for 2", price_inr: 900, minutes: 60 },
    ],
    slots: [
      { day: "Saturday", time: "20:00", available: true },
      { day: "Saturday", time: "20:30", available: true },
      { day: "Saturday", time: "21:00", available: false },
    ],
  },
  gym: {
    name: "Powerhouse Gym (sample concept)",
    services: [
      { name: "Free trial session", price_inr: 0, minutes: 60 },
      { name: "Monthly plan", price_inr: 1499, minutes: 0 },
    ],
    slots: [
      { day: "Sunday", time: "08:00", available: true },
      { day: "Sunday", time: "09:00", available: true },
      { day: "Sunday", time: "10:00", available: false },
    ],
  },
};

function loadBookings() {
  try {
    return JSON.parse(localStorage.getItem("agentready_bookings") || "[]");
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem("agentready_bookings", JSON.stringify(bookings));
}

export async function website_check_availability({ business_id }) {
  const business = BUSINESSES[business_id];
  if (!business) return { error: `Unknown business: ${business_id}` };
  return {
    business_id,
    name: business.name,
    services: business.services,
    slots: business.slots,
  };
}

export async function website_create_booking({ business_id, service, day, time, consent }) {
  if (consent !== true) {
    return { error: "Consent required before booking. Show the plan and ask the visitor first." };
  }
  const business = BUSINESSES[business_id];
  if (!business) return { error: `Unknown business: ${business_id}` };
  const slot = business.slots.find((s) => s.day === day && s.time === time);
  if (!slot || !slot.available) {
    return { error: `Slot not available: ${day} ${time} at ${business.name}` };
  }
  const booking = {
    booking_id: `ARL-${business_id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
    business_id,
    business_name: business.name,
    service,
    day,
    time,
    status: "confirmed (sample demo)",
  };
  const bookings = loadBookings();
  bookings.push(booking);
  saveBookings(bookings);
  return booking;
}

export async function website_cancel_booking({ booking_id }) {
  const bookings = loadBookings();
  const booking = bookings.find((b) => b.booking_id === booking_id);
  if (!booking) return { error: `Booking not found: ${booking_id}` };
  booking.status = "cancelled (sample demo)";
  saveBookings(bookings);
  return booking;
}
