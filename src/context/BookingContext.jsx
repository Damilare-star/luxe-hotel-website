import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
    roomType: '',
    selectedRoom: null
  });

  const updateBooking = (data) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  const calculateNights = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 0;
    const start = new Date(bookingData.checkIn);
    const end = new Date(bookingData.checkOut);
    const diff = end - start;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    if (!bookingData.selectedRoom) return 0;
    const nights = calculateNights();
    return nights * bookingData.selectedRoom.price;
  };

  return (
    <BookingContext.Provider value={{ 
      bookingData, 
      updateBooking, 
      calculateNights, 
      calculateTotal 
    }}>
      {children}
    </BookingContext.Provider>
  );
};
