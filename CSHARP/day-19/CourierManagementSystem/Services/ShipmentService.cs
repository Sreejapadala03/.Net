
using CourierManagement.Models;
using CourierManagement.Exceptions;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        private readonly Shipment[] shipments = new Shipment[100];
        private readonly Customer[] customers = new Customer[100];
        private readonly TrackingDetails[] trackingRecords = new TrackingDetails[100];

        private int shipmentCount = 0;
        private int customerCount = 0;
        private int trackingCount = 0;
        private int dailyBookingCount = 0;

        // Register Customer
        public void RegisterCustomer(Customer customer)
        {
            if (customerCount >= customers.Length)
                throw new ArgumentException("Customer storage is full.");

            customers[customerCount++] = customer;

            Console.WriteLine("Customer registered successfully!");
        }

        // Display Customers
        public Customer[] GetAllCustomers()
        {
            Customer[] result = new Customer[customerCount];
            Array.Copy(customers, result, customerCount);
            return result;
        }

        // Find Customer
        public Customer? FindCustomer(int customerId)
        {
            for (int i = 0; i < customerCount; i++)
            {
                if (customers[i]!.CustomerId == customerId)
                    return customers[i];
            }

            return null;
        }

        // Add Shipment
        public void AddShipment(Shipment shipment)
        {
            if (dailyBookingCount >= 20)
                throw new DeliveryLimitExceededException(
                    "Daily shipment booking limit exceeded.");

            if (shipmentCount >= shipments.Length)
                throw new ArgumentException("Shipment storage is full.");

            if (shipment.Weight <= 0 || shipment.Weight > 50)
                throw new InvalidWeightException(
                    "Package weight must be greater than 0 and not exceed 50 kg.");

            if (string.IsNullOrWhiteSpace(shipment.Destination) ||
                string.Equals(shipment.Source.Trim(),
                shipment.Destination.Trim(),
                StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidDestinationException(
                    "Please provide a valid shipment destination.");
            }

            shipments[shipmentCount++] = shipment;
            dailyBookingCount++;

            Console.WriteLine("\nShipment booked successfully!");
        }

        // Get All Shipments
        public Shipment[] GetAllShipments()
        {
            Shipment[] result = new Shipment[shipmentCount];
            Array.Copy(shipments, result, shipmentCount);
            return result;
        }

        // Find Shipment
        public Shipment FindShipment(string shipmentId)
        {
            for (int i = 0; i < shipmentCount; i++)
            {
                if (shipments[i]!.ShipmentId.Equals(
                    shipmentId, StringComparison.OrdinalIgnoreCase))
                {
                    return shipments[i]!;
                }
            }

            throw new ShipmentNotFoundException(
                "Shipment not found. Please enter a valid shipment ID.");
        }

        // Store Tracking Details
        public void AddTrackingDetails(TrackingDetails details)
        {
            if (trackingCount < trackingRecords.Length)
                trackingRecords[trackingCount++] = details;
        }

        // Get Latest Tracking Details
        public TrackingDetails? GetLatestTrackingDetails(string shipmentId)
        {
            for (int i = trackingCount - 1; i >= 0; i--)
            {
                if (trackingRecords[i].TrackingId.Equals(
                    shipmentId, StringComparison.OrdinalIgnoreCase))
                {
                    return trackingRecords[i];
                }
            }

            return null;
        }

        // Early Binding - Method Overloading
        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)weight * 50 + (decimal)distance * 2;
        }

        public decimal CalculateCharge(
            double weight,
            double distance,
            decimal insuranceCharge)
        {
            return (decimal)weight * 50 +
                   (decimal)distance * 2 +
                   insuranceCharge;
        }

        // Late Binding - Base Class Reference
        public void DemonstrateLateBinding()
        {
            Shipment domestic = new DomesticShipment(
                "SH1001", "Ravi Kumar", "Sai Kumar",
                "Vijayawada", "Hyderabad", 10, 275, "Andhra Pradesh");

            Shipment international = new InternationalShipment(
                "SH1002", "Ravi Kumar", "John",
                "Vijayawada", "London", 5, "UK", 500, 1000);

            Shipment express = new ExpressShipment(
                "SH1003", "Ravi Kumar", "Sai Kumar",
                "Vijayawada", "Hyderabad", 10, 275,
                "Andhra Pradesh", "High", 12);

            Console.WriteLine("\nDomestic Charge: Rs." +
                domestic.CalculateDeliveryCharge());

            Console.WriteLine("International Charge: Rs." +
                international.CalculateDeliveryCharge());

            Console.WriteLine("Express Charge: Rs." +
                express.CalculateDeliveryCharge());
        }

        // Dynamic Type
        public void DisplayTrackingInformation(dynamic value)
        {
            Console.WriteLine($"Value: {value}");
            Console.WriteLine($"Runtime Type: {value?.GetType().Name ?? "null"}");
        }

        // Demonstrate Runtime Binding Error
        public void DemonstrateDynamicError()
        {
            try
            {
                dynamic trackingId = 1001;
                Console.WriteLine(trackingId.InvalidMember);
            }
            catch (Microsoft.CSharp.RuntimeBinder.RuntimeBinderException)
            {
                Console.WriteLine(
                    "Runtime binding error handled: Invalid member access.");
            }
        }

        // Shipment Statistics
        public (int TotalShipments, int DeliveredShipments,
                int PendingShipments, int CancelledShipments)
            GetShipmentStatistics()
        {
            int delivered = 0;
            int pending = 0;
            int cancelled = 0;

            foreach (Shipment shipment in GetAllShipments())
            {
                if (shipment.DeliveryStatus == "Delivered")
                    delivered++;
                else if (shipment.DeliveryStatus == "Cancelled")
                    cancelled++;
                else
                    pending++;
            }

            return (shipmentCount, delivered, pending, cancelled);
        }

        // Demonstrate Array Index Exception
        public void DemonstrateInvalidArrayIndex()
        {
            try
            {
                Console.WriteLine(shipments[150]!.ShipmentId);
            }
            catch (IndexOutOfRangeException)
            {
                Console.WriteLine("Invalid shipment array index handled.");
            }
        }
    }
}
