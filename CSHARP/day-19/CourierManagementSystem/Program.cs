
using CourierManagement.Models;
using CourierManagement.Services;
using CourierManagement.Utilities;
using CourierManagement.Exceptions;
using CourierManagement.Interfaces;
using System.IO;

namespace CourierManagementSystem
{
    class Program
    {
        static ShipmentService shipmentService = new ShipmentService();
        static DeliveryService deliveryService = new DeliveryService();

        static void Main(string[] args)
        {
            bool running = true;

            Console.WriteLine("========================================");
            Console.WriteLine("     COURIER AND LOGISTICS SYSTEM");
            Console.WriteLine("========================================");

            while (running)
            {
                try
                {
                    Console.WriteLine("\n1. Register Customer");
                    Console.WriteLine("2. Book Domestic Shipment");
                    Console.WriteLine("3. Book International Shipment");
                    Console.WriteLine("4. Book Express Shipment");
                    Console.WriteLine("5. Display All Shipments");
                    Console.WriteLine("6. Track Shipment");
                    Console.WriteLine("7. Calculate Delivery Charges");
                    Console.WriteLine("8. Calculate Package Dimensions");
                    Console.WriteLine("9. Update Delivery Status");
                    Console.WriteLine("10. Cancel Shipment");
                    Console.WriteLine("11. Display Shipment Statistics");
                    Console.WriteLine("12. Exit");

                    Console.Write("\nEnter your choice: ");

                    int choice = int.Parse(Console.ReadLine()!);

                    switch (choice)
                    {
                        case 1:
                            RegisterCustomer();
                            break;

                        case 2:
                            BookDomesticShipment();
                            break;

                        case 3:
                            BookInternationalShipment();
                            break;

                        case 4:
                            BookExpressShipment();
                            break;

                        case 5:
                            DisplayAllShipments();
                            break;

                        case 6:
                            TrackShipment();
                            break;

                        case 7:
                            CalculateCharges();
                            break;

                        case 8:
                            CalculateDimensions();
                            break;

                        case 9:
                            UpdateStatus();
                            break;

                        case 10:
                            CancelShipment();
                            break;

                        case 11:
                            DisplayStatistics();
                            DemonstrateRecords();
                            DemonstrateDynamicType();
                            DemonstrateExceptions();
                            break;

                        case 12:
                            running = false;
                            Console.WriteLine("Thank you for using Courier Management System!");
                            break;

                        default:
                            Console.WriteLine("Invalid choice. Please try again.");
                            break;
                    }
                }
                catch (FormatException)
                {
                    Console.WriteLine("Invalid input. Please enter a number.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Entered number is too large.");
                }
                catch (InvalidWeightException ex)
                {
                    Console.WriteLine(ex.Message);
                }
                catch (InvalidDestinationException ex)
                {
                    Console.WriteLine(ex.Message);
                }
                catch (ShipmentNotFoundException ex)
                {
                    Console.WriteLine(ex.Message);
                }
                catch (DeliveryLimitExceededException ex)
                {
                    Console.WriteLine(ex.Message);
                }
                catch (ArgumentException ex)
                {
                    Console.WriteLine("Invalid argument: " + ex.Message);
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Unexpected error: " + ex.Message);
                }
                finally
                {
                    Console.WriteLine("\nOperation completed.");
                }
            }
        }

        // 1. Register Customer
        static void RegisterCustomer()
        {
            Console.WriteLine("\n========== CUSTOMER REGISTRATION ==========");

            int id = InputHelper.ReadInt("Enter Customer ID: ");
            string name = InputHelper.ReadString("Enter Customer Name: ");
            string email = InputHelper.ReadString("Enter Email: ");
            string phone = InputHelper.ReadString("Enter Phone Number: ");
            string address = InputHelper.ReadString("Enter Address: ");

            Customer customer = new Customer(
                id, name, email, phone, address);

            shipmentService.RegisterCustomer(customer);

            Console.WriteLine(customer);
        }

        // Generate Shipment ID
        static string GenerateShipmentId()
        {
            int id = 1001 + shipmentService.GetAllShipments().Length;
            return "SH" + id;
        }

        // Read Common Shipment Details
        static void ReadCommonDetails(
            out string sender,
            out string receiver,
            out string source,
            out string destination,
            out double weight)
        {
            sender = InputHelper.ReadString("Enter Sender Name: ");
            receiver = InputHelper.ReadString("Enter Receiver Name: ");
            source = InputHelper.ReadString("Enter Source: ");
            destination = InputHelper.ReadString("Enter Destination: ");

            InputHelper.ValidateDestination(source, destination);

            weight = InputHelper.ReadWeight();
        }

        // Read Package Dimensions
        static PackageDimensions ReadDimensions()
        {
            Console.WriteLine("\nEnter Package Dimensions:");

            decimal length = InputHelper.ReadDecimal("Length (cm): ");
            decimal width = InputHelper.ReadDecimal("Width (cm): ");
            decimal height = InputHelper.ReadDecimal("Height (cm): ");

            if (length <= 0 || width <= 0 || height <= 0)
            {
                throw new ArgumentException(
                    "Package dimensions must be greater than zero.");
            }

            return new PackageDimensions(length, width, height);
        }

        // Common Booking Confirmation
        static void BookingConfirmation(
            Shipment shipment,
            PackageDimensions dimensions,
            decimal insuranceCharge,
            decimal customsCharge,
            decimal additionalShippingCharge = 0)
        {
            shipmentService.AddShipment(shipment);

            TrackingDetails tracking = new TrackingDetails(
                shipment.ShipmentId,
                shipment.Source,
                shipment.DeliveryStatus,
                DateTime.Now);

            shipmentService.AddTrackingDetails(tracking);

            shipment.DisplayShipmentDetails();

            Console.WriteLine("\n========== PACKAGE INFORMATION ==========");
            dimensions.DisplayDimensions();

            decimal deliveryCharge = shipment.CalculateDeliveryCharge();

            if (additionalShippingCharge > 0)
            {
                Console.WriteLine(
                    "Additional International Shipping Charge: Rs." +
                    additionalShippingCharge);
            }

            deliveryService.DisplayBill(
                deliveryCharge + additionalShippingCharge,
                insuranceCharge,
                customsCharge);

            Console.WriteLine("\nShipment Booked Successfully!");
        }

        // 2. Book Domestic Shipment
        static void BookDomesticShipment()
        {
            Console.WriteLine("\n========== DOMESTIC SHIPMENT ==========");

            ReadCommonDetails(
                out string sender,
                out string receiver,
                out string source,
                out string destination,
                out double weight);

            double distance = (double)InputHelper.ReadDecimal(
                "Enter Distance (km): ");

            string state = InputHelper.ReadString("Enter State: ");

            PackageDimensions dimensions = ReadDimensions();

            DomesticShipment shipment = new DomesticShipment(
                GenerateShipmentId(),
                sender,
                receiver,
                source,
                destination,
                weight,
                distance,
                state);

            BookingConfirmation(shipment, dimensions, 0, 0);
        }

        // 3. Book International Shipment
        static void BookInternationalShipment()
        {
            Console.WriteLine("\n========== INTERNATIONAL SHIPMENT ==========");

            ReadCommonDetails(
                out string sender,
                out string receiver,
                out string source,
                out string destination,
                out double weight);

            string country = InputHelper.ReadString(
                "Enter Destination Country: ");

            decimal customs = InputHelper.ReadDecimal(
                "Enter Customs Charge: ");

            decimal internationalCharge = InputHelper.ReadDecimal(
                "Enter International Shipping Charge: ");

            if (customs < 0 || internationalCharge < 0)
            {
                throw new ArgumentException("Charges cannot be negative.");
            }

            PackageDimensions dimensions = ReadDimensions();

            InternationalShipment shipment = new InternationalShipment(
                GenerateShipmentId(),
                sender,
                receiver,
                source,
                destination,
                weight,
                country,
                customs,
                internationalCharge);

            decimal insurance = shipment.CalculateInsurance();

            BookingConfirmation(
                shipment,
                dimensions,
                insurance,
                0,
                internationalCharge);
        }

        // 4. Book Express Shipment
        static void BookExpressShipment()
        {
            Console.WriteLine("\n========== EXPRESS SHIPMENT ==========");

            ReadCommonDetails(
                out string sender,
                out string receiver,
                out string source,
                out string destination,
                out double weight);

            double distance = (double)InputHelper.ReadDecimal(
                "Enter Distance (km): ");

            string state = InputHelper.ReadString("Enter State: ");

            string priority = InputHelper.ReadString(
                "Enter Priority Level: ");

            int hours = InputHelper.ReadInt(
                "Enter Expected Delivery Hours: ");

            if (distance <= 0 || hours <= 0)
            {
                throw new ArgumentException(
                    "Distance and delivery hours must be positive.");
            }

            PackageDimensions dimensions = ReadDimensions();

            ExpressShipment shipment = new ExpressShipment(
                GenerateShipmentId(),
                sender,
                receiver,
                source,
                destination,
                weight,
                distance,
                state,
                priority,
                hours);

            BookingConfirmation(shipment, dimensions, 0, 0);
        }

        // 5. Display All Shipments
        static void DisplayAllShipments()
        {
            Shipment[] shipments = shipmentService.GetAllShipments();

            if (shipments.Length == 0)
            {
                Console.WriteLine("No shipments available.");
                return;
            }

            Console.WriteLine("\n========== ALL SHIPMENTS ==========");

            foreach (Shipment shipment in shipments)
            {
                shipment.DisplayShipmentDetails();
                Console.WriteLine("--------------------------------");
            }
        }

        // 6. Track Shipment
        static void TrackShipment()
        {
            string id = InputHelper.ReadString("Enter Shipment ID: ");

            Shipment shipment = shipmentService.FindShipment(id);

            Console.WriteLine("\n========== TRACKING INFORMATION ==========");

            if (shipment is ITrackable trackable)
            {
                deliveryService.TrackShipment(trackable);
            }
            else
            {
                Console.WriteLine("Shipment ID: " + shipment.ShipmentId);
                Console.WriteLine("Source: " + shipment.Source);
                Console.WriteLine("Destination: " + shipment.Destination);
                Console.WriteLine("Status: " + shipment.DeliveryStatus);
            }

            TrackingDetails? details =
                shipmentService.GetLatestTrackingDetails(id);

            if (details != null)
            {
                Console.WriteLine("Last Updated: " + details.UpdatedDate);
            }
        }

        // 7. Calculate Delivery Charges
        static void CalculateCharges()
        {
            Console.WriteLine("\n========== DELIVERY CHARGES ==========");

            string id = InputHelper.ReadString("Enter Shipment ID: ");

            Shipment shipment = shipmentService.FindShipment(id);

            Console.WriteLine(
                "Delivery Charge: Rs." +
                shipment.CalculateDeliveryCharge());

            Console.WriteLine("\n========== METHOD OVERLOADING ==========");

            Console.WriteLine(
                "Weight only: Rs." +
                shipmentService.CalculateCharge(shipment.Weight));

            Console.WriteLine(
                "Weight and Distance: Rs." +
                shipmentService.CalculateCharge(
                    shipment.Weight,
                    shipment is DomesticShipment domestic
                        ? domestic.Distance : 0));

            Console.WriteLine(
                "Weight, Distance and Insurance: Rs." +
                shipmentService.CalculateCharge(
                    shipment.Weight,
                    shipment is DomesticShipment domestic2
                        ? domestic2.Distance : 0,
                    100));

            Console.WriteLine("\n========== LATE BINDING ==========");

            shipmentService.DemonstrateLateBinding();
        }

        // 8. Calculate Package Dimensions
        static void CalculateDimensions()
        {
            Console.WriteLine("\n========== PACKAGE DIMENSIONS ==========");

            PackageDimensions original = ReadDimensions();

            PackageDimensions copied = original;

            Console.WriteLine("\nOriginal Dimensions:");
            original.DisplayDimensions();

            copied.Length = 100;

            Console.WriteLine("\nCopied Dimensions After Modification:");
            copied.DisplayDimensions();

            Console.WriteLine("\nOriginal Dimensions Remain Unchanged:");
            original.DisplayDimensions();

            IMeasurable measurable = original;

            Console.WriteLine(
                "\nVolume using Interface: " +
                measurable.CalculateVolume());

            Console.WriteLine(
                "Volumetric Weight using Interface: " +
                measurable.CalculateVolumetricWeight());
        }

        // 9. Update Delivery Status
        static void UpdateStatus()
        {
            string id = InputHelper.ReadString("Enter Shipment ID: ");

            Shipment shipment = shipmentService.FindShipment(id);

            Console.WriteLine("\n1. Booked");
            Console.WriteLine("2. In Transit");
            Console.WriteLine("3. Out for Delivery");
            Console.WriteLine("4. Delivered");

            int choice = InputHelper.ReadInt("Select Status: ");

            string status = choice switch
            {
                1 => "Booked",
                2 => "In Transit",
                3 => "Out for Delivery",
                4 => "Delivered",
                _ => throw new ArgumentException("Invalid status choice.")
            };

            if (shipment is IDeliverable deliverable)
            {
                deliveryService.UpdateStatus(deliverable, status);
            }
            else
            {
                shipment.UpdateDeliveryStatus(status);
            }

            shipmentService.AddTrackingDetails(
                new TrackingDetails(
                    shipment.ShipmentId,
                    status == "Delivered"
                        ? shipment.Destination
                        : shipment.Source,
                    status,
                    DateTime.Now));
        }

        // 10. Cancel Shipment
        static void CancelShipment()
        {
            string id = InputHelper.ReadString("Enter Shipment ID: ");

            Shipment shipment = shipmentService.FindShipment(id);

            if (shipment.DeliveryStatus == "Delivered")
            {
                Console.WriteLine(
                    "Delivered shipments cannot be cancelled.");
                return;
            }

            shipment.UpdateDeliveryStatus("Cancelled");

            shipmentService.AddTrackingDetails(
                new TrackingDetails(
                    shipment.ShipmentId,
                    shipment.Source,
                    "Cancelled",
                    DateTime.Now));

            Console.WriteLine("Shipment cancelled successfully!");
        }

        // 11. Display Statistics
        static void DisplayStatistics()
        {
            var statistics = shipmentService.GetShipmentStatistics();

            Console.WriteLine("\n========== SHIPMENT STATISTICS ==========");

            Console.WriteLine(
                "Total Shipments: " + statistics.TotalShipments);

            Console.WriteLine(
                "Delivered Shipments: " + statistics.DeliveredShipments);

            Console.WriteLine(
                "Pending Shipments: " + statistics.PendingShipments);

            Console.WriteLine(
                "Cancelled Shipments: " + statistics.CancelledShipments);

            var (total, delivered, pending, cancelled) = statistics;

            Console.WriteLine("\nTuple Deconstruction:");
            Console.WriteLine(
                $"{total}, {delivered}, {pending}, {cancelled}");
        }

        // Demonstrate Records
        static void DemonstrateRecords()
        {
            Console.WriteLine("\n========== RECORD DEMONSTRATION ==========");

            Customer customer1 = new Customer(
                1, "Ravi Kumar", "ravi@gmail.com",
                "9876543210", "Vijayawada");

            Customer customer2 = new Customer(
                1, "Ravi Kumar", "ravi@gmail.com",
                "9876543210", "Vijayawada");

            Console.WriteLine("Customer 1: " + customer1);
            Console.WriteLine("Customer 2: " + customer2);

            Console.WriteLine(
                "\nRecord Equality: " + (customer1 == customer2));

            Customer updatedCustomer = customer1 with
            {
                Address = "Hyderabad"
            };

            Console.WriteLine(
                "\nOriginal Address: " + customer1.Address);

            Console.WriteLine(
                "Updated Address: " + updatedCustomer.Address);
        }

        // Demonstrate Dynamic Type
        static void DemonstrateDynamicType()
        {
            Console.WriteLine("\n========== DYNAMIC TYPE DEMONSTRATION ==========");

            dynamic value = 1001;

            shipmentService.DisplayTrackingInformation(value);

            value = "SH1001";
            shipmentService.DisplayTrackingInformation(value);

            TrackingDetails tracking = new TrackingDetails(
                "SH1001", "Vijayawada",
                "In Transit", DateTime.Now);

            value = tracking;
            shipmentService.DisplayTrackingInformation(value);

            value = true;
            shipmentService.DisplayTrackingInformation(value);

            var normalValue = 100;
            dynamic dynamicValue = 100;

            Console.WriteLine("\nvar Type: " +
                normalValue.GetType().Name);

            Console.WriteLine("dynamic Type: " +
                dynamicValue.GetType().Name);

            dynamicValue = "Courier";
            Console.WriteLine("Dynamic value changed to: " + dynamicValue);

            shipmentService.DemonstrateDynamicError();
        }

        // Demonstrate Built-in Exceptions
        static void DemonstrateExceptions()
        {
            Console.WriteLine("\n========== EXCEPTION DEMONSTRATION ==========");

            try
            {
                int number = int.Parse("ABC");
            }
            catch (FormatException)
            {
                Console.WriteLine("FormatException handled.");
            }

            try
            {
                int number = int.Parse("999999999999999999999999");
            }
            catch (OverflowException)
            {
                Console.WriteLine("OverflowException handled.");
            }

            try
            {
                Shipment? shipment = null;
                Console.WriteLine(shipment!.ShipmentId);
            }
            catch (NullReferenceException)
            {
                Console.WriteLine("NullReferenceException handled.");
            }

            shipmentService.DemonstrateInvalidArrayIndex();

            deliveryService.DemonstrateDivisionException();

            try
            {
                File.ReadAllText("shipment-report.txt");
            }
            catch (FileNotFoundException)
            {
                Console.WriteLine(
                    "FileNotFoundException: Shipment report not found.");
            }

            try
            {
                throw new ArgumentException(
                    "Invalid shipment argument.");
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine(
                    "ArgumentException: " + ex.Message);
            }

            try
            {
                int number = int.Parse("INVALID");
            }
            catch (Exception ex) when (
                ex is FormatException || ex is OverflowException)
            {
                Console.WriteLine(
                    "Exception filter handled: " + ex.GetType().Name);
            }

            Console.WriteLine("\nAll exception demonstrations completed.");
        }
    }
}
