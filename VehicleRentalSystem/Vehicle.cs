
using System;

namespace VehicleRentalSystem
{
    public class Vehicle
    {
        // 1. Instance Fields
        private int vehicleId;
        private string vehicleName;
        private decimal rentalPricePerDay;
        private bool isAvailable;

        // 2. Static Fields
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // 3. Constant Fields
        public const decimal GST_RATE = 18;
        public const int MAX_RENTAL_DAYS = 30;

        // 4. Readonly Field
        public readonly DateTime registrationDate;

        // Used for generating unique IDs
        private static int nextVehicleId = 1000;

        // 5. Properties

        // Read-only Property
        public int VehicleId
        {
            get { return vehicleId; }
        }

        // Auto-implemented Property
        public string VehicleName { get; set; }

        // Read-write Property
        public decimal RentalPricePerDay
        {
            get { return rentalPricePerDay; }
            set
            {
                if (value > 0)
                {
                    rentalPricePerDay = value;
                }
                else
                {
                    Console.WriteLine("Invalid rental price! Price must be greater than zero.");
                }
            }
        }

        // Init-only Property
        public string RegistrationNumber { get; init; } = "";

        // Availability Property
        public bool IsAvailable
        {
            get { return isAvailable; }
            protected set { isAvailable = value; }
        }

        // 6. Static Constructor
        static Vehicle()
        {
            companyName = "ABC Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0;

            Console.WriteLine("Vehicle static constructor executed.");
        }

        // 7. Parameterless Constructor
        public Vehicle() : this(0, "Unknown Vehicle", 500)
        {
            Console.WriteLine("Parameterless constructor executed.");
        }

        // 8. Parameterized Constructor
        public Vehicle(int vehicleId, string vehicleName)
            : this(vehicleId, vehicleName, 500)
        {
            Console.WriteLine("Two-parameter constructor executed.");
        }

        public Vehicle(int vehicleId, string vehicleName,
                       decimal rentalPricePerDay)
        {
            this.vehicleId = vehicleId;
            this.vehicleName = vehicleName;
            this.VehicleName = vehicleName;

            this.rentalPricePerDay = 500;
            RentalPricePerDay = rentalPricePerDay;

            this.isAvailable = true;
            this.registrationDate = DateTime.Now;

            totalVehicles++;

            Console.WriteLine("Three-parameter constructor executed.");
        }

        // 9. Copy Constructor
        public Vehicle(Vehicle existingVehicle)
            : this(nextVehicleId++,
                   existingVehicle.VehicleName,
                   existingVehicle.RentalPricePerDay)
        {
            this.RegistrationNumber = existingVehicle.RegistrationNumber;

            Console.WriteLine("Copy constructor executed.");
        }

        // 10. Static Methods

        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("\nCompany Name: " + companyName);
            Console.WriteLine("GST Rate: " + GST_RATE + "%");
            Console.WriteLine("Maximum Rental Days: " + MAX_RENTAL_DAYS);
        }

        public static void DisplayStatistics()
        {
            Console.WriteLine("\n========== COMPANY STATISTICS ==========");
            Console.WriteLine("Total Vehicles: " + totalVehicles);
            Console.WriteLine("Total Bookings: " + totalBookings);
            Console.WriteLine("Total Revenue: Rs. " + totalRevenue);
        }

        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100;
        }

        public static bool ValidateRentalDays(int days)
        {
            return days > 0 && days <= MAX_RENTAL_DAYS;
        }

        // 11. Non-Static Methods

        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("\n========== VEHICLE DETAILS ==========");
            Console.WriteLine("Vehicle ID: " + vehicleId);
            Console.WriteLine("Vehicle Name: " + VehicleName);
            Console.WriteLine("Registration Number: " + RegistrationNumber);
            Console.WriteLine("Rental Price Per Day: Rs. " + RentalPricePerDay);
            Console.WriteLine("Registration Date: " + registrationDate);
            Console.WriteLine("Availability: " +
                (isAvailable ? "Available" : "Not Available"));
        }

        public void RentVehicle()
        {
            if (isAvailable)
            {
                isAvailable = false;
                Console.WriteLine("Vehicle rented successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle is already rented.");
            }
        }

        public void ReturnVehicle()
        {
            if (!isAvailable)
            {
                isAvailable = true;
                Console.WriteLine("Vehicle returned successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle is already available.");
            }
        }

        public virtual decimal CalculateRental(int days)
        {
            return RentalPricePerDay * days;
        }

        public void UpdateRentalPrice(decimal price)
        {
            RentalPricePerDay = price;
        }

        // 12. out Parameter
        public static void CalculateRentalBill(
            decimal price,
            int days,
            out decimal baseAmount,
            out decimal gstAmount,
            out decimal finalAmount)
        {
            baseAmount = price * days;
            gstAmount = CalculateGST(baseAmount);
            finalAmount = baseAmount + gstAmount;
        }

        // 13. in Parameter
        public static void DisplayRentalPrice(in decimal price)
        {
            Console.WriteLine("Rental Price: Rs. " + price);

            // price = 1000; 
            // Not allowed because price is an in parameter.
        }
    }
}
