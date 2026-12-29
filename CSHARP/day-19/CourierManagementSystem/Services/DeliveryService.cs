
using CourierManagement.Models;
using CourierManagement.Interfaces;

namespace CourierManagement.Services
{
    public class DeliveryService
    {
        // Calculate Shipment Bill using Named Tuple
        public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
            CalculateShipmentBill(
                decimal deliveryCharge,
                decimal insuranceCharge,
                decimal customsCharge)
        {
            decimal subtotal = deliveryCharge +
                               insuranceCharge +
                               customsCharge;

            decimal gstAmount = subtotal * 0.18m;
            decimal finalAmount = subtotal + gstAmount;

            return (subtotal, gstAmount, finalAmount);
        }

        // Track using Interface Reference
        public void TrackShipment(ITrackable shipment)
        {
            shipment.TrackShipment();
            Console.WriteLine(
                "Current Location: " + shipment.GetCurrentLocation());
        }

        // Deliver using Interface Reference
        public void DeliverShipment(IDeliverable shipment)
        {
            shipment.DeliverShipment();
        }

        // Update status using Interface Reference
        public void UpdateStatus(
            IDeliverable shipment, string status)
        {
            shipment.UpdateDeliveryStatus(status);
        }

        // Calculate Insurance using Interface Reference
        public decimal GetInsurance(IInsurable shipment)
        {
            shipment.DisplayInsuranceDetails();
            return shipment.CalculateInsurance();
        }

        // Demonstrate Tuple Deconstruction
        public void DisplayBill(
            decimal deliveryCharge,
            decimal insuranceCharge,
            decimal customsCharge)
        {
            var bill = CalculateShipmentBill(
                deliveryCharge,
                insuranceCharge,
                customsCharge);

            Console.WriteLine("\n========== SHIPMENT INVOICE ==========");
            Console.WriteLine($"Delivery Charge : Rs.{deliveryCharge}");
            Console.WriteLine($"Insurance Charge: Rs.{insuranceCharge}");
            Console.WriteLine($"Customs Charge  : Rs.{customsCharge}");
            Console.WriteLine($"Subtotal        : Rs.{bill.Subtotal}");
            Console.WriteLine($"GST (18%)       : Rs.{bill.GSTAmount}");
            Console.WriteLine($"Final Amount    : Rs.{bill.FinalAmount}");

            // Tuple deconstruction
            var (subtotal, gst, finalAmount) = bill;

            Console.WriteLine("\nTuple Deconstruction:");
            Console.WriteLine($"Subtotal: Rs.{subtotal}");
            Console.WriteLine($"GST: Rs.{gst}");
            Console.WriteLine($"Final Amount: Rs.{finalAmount}");
        }

        // Demonstrate DivideByZeroException
        public void DemonstrateDivisionException()
        {
            try
            {
                int deliveryCharge = 1000;
                int numberOfParts = 0;

                int result = deliveryCharge / numberOfParts;

                Console.WriteLine(result);
            }
            catch (DivideByZeroException)
            {
                Console.WriteLine(
                    "Error: Cannot divide delivery charge by zero.");
            }
            finally
            {
                Console.WriteLine("Division operation completed.");
            }
        }
    }
}
