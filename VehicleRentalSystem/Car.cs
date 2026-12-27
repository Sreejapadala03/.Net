
using System;

namespace VehicleRentalSystem
{
    public class Car : Vehicle
    {
        // Car-specific properties
        public int NumberOfSeats { get; set; }
        public string FuelType { get; set; }
        public bool IsACAvailable { get; set; }

        // Parameterized Constructor
        public Car(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay,
            string registrationNumber,
            int numberOfSeats,
            string fuelType,
            bool isACAvailable)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            RegistrationNumber = registrationNumber;
            NumberOfSeats = numberOfSeats;
            FuelType = fuelType;
            IsACAvailable = isACAvailable;
        }

        // Method Overriding
        public override decimal CalculateRental(int days)
        {
            decimal baseAmount = base.CalculateRental(days);
            decimal insuranceCharge = 500;

            return baseAmount + insuranceCharge;
        }

        // Display Vehicle Details
        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            Console.WriteLine("Vehicle Type: Car");
            Console.WriteLine("Number of Seats: " + NumberOfSeats);
            Console.WriteLine("Fuel Type: " + FuelType);
            Console.WriteLine("AC Available: " +
                (IsACAvailable ? "Yes" : "No"));
        }

        // Car-specific method
        public void DisplayCarInformation()
        {
            Console.WriteLine("\nCar Information");
            Console.WriteLine("Seats: " + NumberOfSeats);
            Console.WriteLine("Fuel: " + FuelType);
        }
    }
}
