#nullable disable
using System;
using System.Collections.Generic;
using System.Linq;

namespace VehicleRentalSystem
{
    class Program
    {
        static List<Vehicle> vehicles = new List<Vehicle>();
        static List<Customer> customers = new List<Customer>();
        static List<Rental> bookings = new List<Rental>();

        static RentalService service;
        static int nextVehicleId = 107;

        static void Main(string[] args)
        {
            // Create two objects of each vehicle type
            vehicles.Add(new Car(101, "Hyundai Creta", 1500,
                "AP39AB1234", 5, "Petrol", true));

            vehicles.Add(new Car(102, "Honda City", 1800,
                "AP39CD5678", 5, "Diesel", true));

            vehicles.Add(new Bike(103, "Royal Enfield", 500,
                "AP39EF1234", 350, true, 35));

            vehicles.Add(new Bike(104, "Honda Activa", 300,
                "AP39GH5678", 110, true, 45));

            vehicles.Add(new Truck(105, "Tata Truck", 3000,
                "AP39IJ1234", 10, 6, 15));

            vehicles.Add(new Truck(106, "Ashok Leyland", 3500,
                "AP39KL5678", 12, 10, 20));

            service = new RentalService(vehicles);

            // Sample customer
            customers.Add(new Customer(
                "Ravi Kumar",
                "ravi@gmail.com",
                "9876543210",
                25,
                "Vijayawada"));

            DemonstrateConcepts();

            bool running = true;

            while (running)
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
                Console.WriteLine("========================================");
                Console.WriteLine("1. Add Vehicle");
                Console.WriteLine("2. Display All Vehicles");
                Console.WriteLine("3. Display Available Vehicles");
                Console.WriteLine("4. Register Customer");
                Console.WriteLine("5. Search Vehicle");
                Console.WriteLine("6. Book Vehicle");
                Console.WriteLine("7. Return Vehicle");
                Console.WriteLine("8. Calculate Rental Bill");
                Console.WriteLine("9. Display Booking History");
                Console.WriteLine("10. Display Company Statistics");
                Console.WriteLine("11. Exit");
                Console.WriteLine("========================================");

                int choice = ReadInt("Enter your choice: ");

                switch (choice)
                {
                    case 1:
                        AddVehicle();
                        break;

                    case 2:
                        DisplayAllVehicles();
                        break;

                    case 3:
                        DisplayAvailableVehicles();
                        break;

                    case 4:
                        RegisterCustomer();
                        break;

                    case 5:
                        SearchVehicle();
                        break;

                    case 6:
                        BookVehicle();
                        break;

                    case 7:
                        ReturnVehicle();
                        break;

                    case 8:
                        CalculateRentalBill();
                        break;

                    case 9:
                        DisplayBookingHistory();
                        break;

                    case 10:
                        Vehicle.DisplayCompanyDetails();
                        Vehicle.DisplayStatistics();
                        break;

                    case 11:
                        running = false;
                        Console.WriteLine("Thank you for using Vehicle Rental Management System!");
                        break;

                    default:
                        Console.WriteLine("Invalid choice! Please try again.");
                        break;
                }
            }
        }

        // ADD VEHICLE
        static void AddVehicle()
        {
            Console.WriteLine("\n1. Car");
            Console.WriteLine("2. Bike");
            Console.WriteLine("3. Truck");

            int type = ReadInt("Select vehicle type: ");

            Console.Write("Enter vehicle name: ");
            string name = Console.ReadLine() ?? "";

            decimal price = ReadDecimal("Enter rental price per day: ");

            string registration = "AP39NEW" + nextVehicleId;

            switch (type)
            {
                case 1:
                    int seats = ReadInt("Enter number of seats: ");

                    Console.Write("Enter fuel type: ");
                    string fuel = Console.ReadLine() ?? "";

                    Console.Write("Is AC available (yes/no): ");
                    bool ac = Console.ReadLine()?.ToLower() == "yes";

                    vehicles.Add(new Car(nextVehicleId, name, price,
                        registration, seats, fuel, ac));
                    break;

                case 2:
                    int engine = ReadInt("Enter engine capacity: ");

                    Console.Write("Is helmet available (yes/no): ");
                    bool helmet = Console.ReadLine()?.ToLower() == "yes";

                    decimal mileage = ReadDecimal("Enter mileage: ");

                    vehicles.Add(new Bike(nextVehicleId, name, price,
                        registration, engine, helmet, mileage));
                    break;

                case 3:
                    decimal capacity = ReadDecimal("Enter loading capacity: ");
                    int wheels = ReadInt("Enter number of wheels: ");
                    decimal maximumLoad = ReadDecimal("Enter maximum load: ");

                    vehicles.Add(new Truck(nextVehicleId, name, price,
                        registration, capacity, wheels, maximumLoad));
                    break;

                default:
                    Console.WriteLine("Invalid vehicle type.");
                    return;
            }

            nextVehicleId++;

            Console.WriteLine("Vehicle added successfully!");
        }

        // DISPLAY ALL VEHICLES
        static void DisplayAllVehicles()
        {
            Console.WriteLine("\n========== ALL VEHICLES ==========");

            foreach (Vehicle vehicle in vehicles)
            {
                vehicle.DisplayVehicleDetails();
            }
        }

        // DISPLAY AVAILABLE VEHICLES
        static void DisplayAvailableVehicles()
        {
            Console.WriteLine("\n========== AVAILABLE VEHICLES ==========");

            foreach (Vehicle vehicle in vehicles)
            {
                if (vehicle.IsAvailable)
                {
                    vehicle.DisplayVehicleDetails();
                }
            }
        }

        // REGISTER CUSTOMER
        static void RegisterCustomer()
        {
            Console.Write("\nEnter customer name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter email: ");
            string email = Console.ReadLine() ?? "";

            Console.Write("Enter phone number: ");
            string phone = Console.ReadLine() ?? "";

            int age = ReadInt("Enter age: ");

            Console.Write("Enter city: ");
            string city = Console.ReadLine() ?? "";

            // Named arguments in different order
            Customer customer = service.RegisterCustomer(
                city: city,
                age: age,
                phoneNumber: phone,
                email: email,
                customerName: name);

            customers.Add(customer);

            Console.WriteLine("Customer details saved successfully.");
        }

        // SEARCH VEHICLE
        static void SearchVehicle()
        {
            Console.WriteLine("\n1. Search by Vehicle ID");
            Console.WriteLine("2. Search by Vehicle Name");
            Console.WriteLine("3. Search by Maximum Rental Price");

            int choice = ReadInt("Enter choice: ");

            Vehicle vehicle = null;

            switch (choice)
            {
                case 1:
                    int id = ReadInt("Enter vehicle ID: ");
                    vehicle = service.SearchVehicle(id);
                    break;

                case 2:
                    Console.Write("Enter vehicle name: ");
                    string name = Console.ReadLine() ?? "";
                    vehicle = service.SearchVehicle(name);
                    break;

                case 3:
                    decimal price = ReadDecimal("Enter maximum price: ");
                    vehicle = service.SearchVehicle(price);
                    break;

                default:
                    Console.WriteLine("Invalid choice.");
                    return;
            }

            if (vehicle != null)
            {
                vehicle.DisplayVehicleDetails();
            }
            else
            {
                Console.WriteLine("Vehicle not found.");
            }
        }

        // BOOK VEHICLE
        static void BookVehicle()
        {
            int id = ReadInt("Enter vehicle ID: ");

            Console.Write("Enter customer name: ");
            string name = Console.ReadLine() ?? "";

            Console.WriteLine("\n1. Default Booking");
            Console.WriteLine("2. Custom Booking");

            int choice = ReadInt("Select booking type: ");

            if (choice == 1)
            {
                // Optional parameters use their default values
                service.BookVehicle(
                    customers, bookings,
                    vehicleId: id,
                    customerName: name);
            }
            else if (choice == 2)
            {
                int days = ReadInt("Enter rental days: ");

                Console.Write("Insurance required (yes/no): ");
                bool insurance = Console.ReadLine()?.ToLower() == "yes";

                decimal discount = ReadDecimal("Enter discount percentage: ");

                // All optional parameters supplied using named arguments
                service.BookVehicle(
                    customers,
                    bookings,
                    vehicleId: id,
                    customerName: name,
                    rentalDays: days,
                    insuranceRequired: insurance,
                    discountPercentage: discount);
            }
            else
            {
                Console.WriteLine("Invalid booking type.");
            }
        }

        // RETURN VEHICLE
        static void ReturnVehicle()
        {
            int id = ReadInt("Enter vehicle ID to return: ");

            Vehicle vehicle = service.SearchVehicle(id);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
                return;
            }

            Rental rental = bookings.LastOrDefault(
                b => b.Vehicle.VehicleId == id && !b.IsReturned);

            if (rental == null)
            {
                Console.WriteLine("No active booking found for this vehicle.");
                return;
            }

            vehicle.ReturnVehicle();
            rental.IsReturned = true;
        }

        // CALCULATE RENTAL BILL USING OUT
        static void CalculateRentalBill()
        {
            decimal price = ReadDecimal("Enter rental price per day: ");
            int days = ReadInt("Enter rental days: ");

            Vehicle.CalculateRentalBill(
                price, days,
                out decimal baseAmount,
                out decimal gstAmount,
                out decimal finalAmount);

            Console.WriteLine("\n========== RENTAL BILL ==========");
            Console.WriteLine("Rental Price Per Day: Rs. " + price);
            Console.WriteLine("Rental Days: " + days);
            Console.WriteLine("Base Rental Amount: Rs. " + baseAmount);
            Console.WriteLine("GST Amount: Rs. " + gstAmount);
            Console.WriteLine("Final Rental Amount: Rs. " + finalAmount);
        }

        // BOOKING HISTORY
        static void DisplayBookingHistory()
        {
            Console.WriteLine("\n========== BOOKING HISTORY ==========");

            if (bookings.Count == 0)
            {
                Console.WriteLine("No bookings available.");
                return;
            }

            foreach (Rental rental in bookings)
            {
                service.DisplayBooking(
                    rental.BookingId,
                    rental.Customer.CustomerName);

                // DisplayBooking overloaded method
                service.DisplayBooking(
                    rental.Customer.CustomerName,
                    rental.BookingId);

                Console.WriteLine("Vehicle: " + rental.Vehicle.VehicleName);
                Console.WriteLine("Days: " + rental.RentalDays);
                Console.WriteLine("Amount: Rs. " + rental.FinalRentalAmount);
                Console.WriteLine("Status: " +
                    (rental.IsReturned ? "Returned" : "Active"));
                Console.WriteLine("----------------------------------------");
            }
        }

        // INPUT VALIDATION
        static int ReadInt(string message)
        {
            int value;

            while (true)
            {
                Console.Write(message);

                if (int.TryParse(Console.ReadLine(), out value))
                {
                    return value;
                }

                Console.WriteLine("Invalid input! Enter a valid integer.");
            }
        }

        static decimal ReadDecimal(string message)
        {
            decimal value;

            while (true)
            {
                Console.Write(message);

                if (decimal.TryParse(Console.ReadLine(), out value))
                {
                    return value;
                }

                Console.WriteLine("Invalid input! Enter a valid amount.");
            }
        }

        // DEMONSTRATION OF ALL IMPORTANT CONCEPTS
        static void DemonstrateConcepts()
        {
            Console.WriteLine("\n========== CONCEPT DEMONSTRATIONS ==========");

            // Static method overloading
            Console.WriteLine("\nMethod Overloading:");
            Console.WriteLine("One argument: " +
                RentalService.CalculateBill(1000));

            Console.WriteLine("Two arguments: " +
                RentalService.CalculateBill(1000, 5));

            Console.WriteLine("Three arguments: " +
                RentalService.CalculateBill(1000, 5, 10));

            // params parameter
            Console.WriteLine("\nAdditional Charges:");

            Console.WriteLine("Zero arguments: " +
                RentalService.CalculateTotalAdditionalCharges());

            Console.WriteLine("Two arguments: " +
                RentalService.CalculateTotalAdditionalCharges(100, 500));

            Console.WriteLine("Three arguments: " +
                RentalService.CalculateTotalAdditionalCharges(100, 500, 200));

            Console.WriteLine("Five arguments: " +
                RentalService.CalculateTotalAdditionalCharges(
                    100, 200, 300, 400, 500));

            // in parameter
            decimal price = 1000;
            Vehicle.DisplayRentalPrice(in price);

            // Named arguments in different orders
            Customer sample = service.RegisterCustomer(
                customerName: "Anil",
                email: "anil@gmail.com",
                phoneNumber: "9999999999",
                age: 22,
                city: "Hyderabad");

            Console.WriteLine("Sample customer registered.");

            // Customer write-only property
            sample.CustomerPin = "5678";

            // Constructor demonstration
            Vehicle original = new Vehicle(200, "Test Vehicle", 700);
            Vehicle copied = new Vehicle(original);

            // Parameterless and chained constructors
            Vehicle defaultVehicle = new Vehicle();
            Vehicle twoParameterVehicle = new Vehicle(201, "Test Car");

            // Private constructor demonstration
            RentalConfiguration configuration =
                RentalConfiguration.CreateConfiguration();

            configuration.DisplayConfiguration();

            // Instance field demonstration
            Console.WriteLine("\nInstance and Static Fields:");
            Console.WriteLine("Original Vehicle ID: " + original.VehicleId);
            Console.WriteLine("Copied Vehicle ID: " + copied.VehicleId);
            Console.WriteLine("Total Vehicles: " + Vehicle.totalVehicles);

            // Type casting
            DemonstrateTypeCasting();

            // Upcasting, downcasting and polymorphism
            DemonstratePolymorphism();

            Console.WriteLine("\n========== DEMONSTRATION COMPLETED ==========");
        }

        // TYPE CASTING
        static void DemonstrateTypeCasting()
        {
            Console.WriteLine("\n========== TYPE CASTING ==========");

            // Implicit Casting
            byte b = 10;
            int i = b;

            int number = 100;
            long longNumber = number;

            int value = 50;
            double doubleValue = value;

            char character = 'A';
            int characterValue = character;

            Console.WriteLine("\nImplicit Casting:");
            Console.WriteLine("Byte to Int: " + b + " -> " + i);
            Console.WriteLine("Int to Long: " + number + " -> " + longNumber);
            Console.WriteLine("Int to Double: " + value + " -> " + doubleValue);
            Console.WriteLine("Char to Int: " + character + " -> " + characterValue);

            // Explicit Casting
            double d = 99.75;
            int convertedInt = (int)d;

            decimal money = 1500.75m;
            int convertedMoney = (int)money;

            long largeNumber = 50000;
            int convertedLong = (int)largeNumber;

            int ascii = 65;
            char convertedChar = (char)ascii;

            Console.WriteLine("\nExplicit Casting:");
            Console.WriteLine("Double to Int: " + d + " -> " + convertedInt);
            Console.WriteLine("Decimal to Int: " + money + " -> " + convertedMoney);
            Console.WriteLine("Long to Int: " + largeNumber + " -> " + convertedLong);
            Console.WriteLine("Int to Char: " + ascii + " -> " + convertedChar);
        }

        // UPCASTING, DOWNCASTING AND RUNTIME POLYMORPHISM
        static void DemonstratePolymorphism()
        {
            Console.WriteLine("\n========== RUNTIME POLYMORPHISM ==========");

            Vehicle car = new Car(301, "Demo Car", 1500,
                "DEMO101", 5, "Petrol", true);

            Vehicle bike = new Bike(302, "Demo Bike", 500,
                "DEMO102", 350, true, 35);

            Vehicle truck = new Truck(303, "Demo Truck", 3000,
                "DEMO103", 10, 6, 15);

            // Upcasting: Child objects to Parent references
            Vehicle[] vehicleReferences = { car, bike, truck };

            foreach (Vehicle vehicle in vehicleReferences)
            {
                vehicle.DisplayVehicleDetails();

                Console.WriteLine("Two-Day Rental: Rs. " +
                    vehicle.CalculateRental(2));
            }

            // Safe Downcasting using pattern matching
            if (car is Car carObject)
            {
                carObject.DisplayCarInformation();
            }

            if (bike is Bike bikeObject)
            {
                bikeObject.DisplayBikeInformation();
            }

            if (truck is Truck truckObject)
            {
                truckObject.DisplayTruckInformation();
            }

            Console.WriteLine("Upcasting and downcasting completed.");
        }
    }
}
