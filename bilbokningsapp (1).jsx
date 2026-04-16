import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CarBookingApp() {
  const [bookings, setBookings] = useState([]);
  const [name, setName] = useState("");
  const [car, setCar] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("bookings");
    if (saved) setBookings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = () => {
    if (!name || !car || !date) return;

    const newBooking = {
      id: Date.now(),
      name,
      car,
      date,
    };

    setBookings((prev) => [...prev, newBooking]);
    setName("");
    setCar("");
    setDate("");
  };

  const deleteBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-3 sm:p-6">
      <div className="w-full max-w-2xl space-y-4">
        <h1 className="text-xl sm:text-2xl font-bold text-center">
          Bilbokningsapp
        </h1>

        <Card>
          <CardContent className="space-y-3 p-3 sm:p-4">
            <Input
              placeholder="Namn"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              placeholder="Bil (t.ex. Volvo V70)"
              value={car}
              onChange={(e) => setCar(e.target.value)}
            />
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <Button className="w-full" onClick={addBooking}>
              Boka
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {bookings.length === 0 && (
            <p className="text-gray-500 text-center">
              Inga bokningar ännu
            </p>
          )}

          {bookings.map((b) => (
            <Card key={b.id}>
              <CardContent className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 sm:p-4">
                <div>
                  <p className="font-semibold text-sm sm:text-base">
                    {b.name}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {b.car} — {b.date}
                  </p>
                </div>

                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => deleteBooking(b.id)}
                >
                  Ta bort
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
