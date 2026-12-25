// AgentReady Local — sample site actions (demo data only, stored in the browser).
// The runtime must show the visitor the booking details and get consent
// before calling website_create_booking (a write action).

const BUSINESSES = {
  salon: {
    name: "Glow Studio Salon",
    services: [
      { name: "Haircut + styling", price_inr: 399, minutes: 45 },
      { name: "Beard trim", price_inr: 149, minutes: 20 },
      { name: "Facial (45 min)", price_inr: 799, minutes: 45 },
    ],
    slots: [
      { day: "Saturday", time: "17:00", available: false },
      { day: "Saturday", time: "17:45", available: true },
      { day: "Saturday", time: "18:30", available: true },
    ],
  },
  restaurant: {
    name: "The Corner Café",
    services: [
      { name: "Table for 2–8 guests", price_inr: 0, note: "Free booking" },
      { name: "Veg dinner for 4", price_inr: 1800, minutes: 90 },
      { name: "Weekend brunch", price_inr: 499, note: "per person" },
      { name: "Birthday corner", price_inr: 999 },
    ],
    slots: [
      { day: "Saturday", time: "20:00", available: true },
      { day: "Saturday", time: "20:30", available: true },
      { day: "Saturday", time: "21:00", available: false },
    ],
  },
  gym: {
    name: "PulseFit Gym",
    services: [
      { name: "1-day trial", price_inr: 0 },
      { name: "Monthly membership", price_inr: 1499 },
      { name: "Personal training", price_inr: 6999, note: "per month" },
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
  if (service && !business.services.some((sv) => sv.name === service)) {
    return { error: `Unknown service at ${business.name}: ${service}. Known: ${business.services.map((sv) => sv.name).join(", ")}` };
  }
  const slot = business.slots.find((s) => s.day === day && s.time === time);
  const already = loadBookings().some((b) => b.business_id === business_id && b.day === day && b.time === time && b.status.startsWith("confirmed"));
  if (already) return { error: `Slot already booked in this demo: ${day} ${time} at ${business.name}` };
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

export async function website_cancel_booking({ booking_id, consent }) {
  if (consent !== true) {
    return { error: "Consent required before cancelling. Ask the visitor first." };
  }
  const bookings = loadBookings();
  const booking = bookings.find((b) => b.booking_id === booking_id);
  if (!booking) return { error: `Booking not found: ${booking_id}` };
  booking.status = "cancelled (sample demo)";
  saveBookings(bookings);
  return booking;
}
