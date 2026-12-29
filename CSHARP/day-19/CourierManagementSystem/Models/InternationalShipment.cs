
using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class InternationalShipment : Shipment, ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(
            string shipmentId,
            string senderName,
            string receiverName,
            string source,
            string destination,
            double weight,
            string destinationCountry,
            decimal customsCharge,
            decimal internationalShippingCharge)
            : base(
                shipmentId,
                senderName,
                receiverName,
                source,
                destination,
                weight)
        {
            DestinationCountry = destinationCountry;
            CustomsCharge = customsCharge;
            InternationalShippingCharge = internationalShippingCharge;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return ((decimal)Weight * 500) + CustomsCharge;
        }

        public decimal CalculateInsurance()
        {
            return (decimal)Weight * 10;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine("Insurance Amount: Rs." + CalculateInsurance());
        }

        public void TrackShipment()
        {
            Console.WriteLine("Tracking International Shipment: " + ShipmentId);
            Console.WriteLine("Current Location: " + Source);
            Console.WriteLine("Destination: " + Destination);
            Console.WriteLine("Status: " + DeliveryStatus);
        }

        public string GetCurrentLocation()
        {
            return Source;
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
            Console.WriteLine("International shipment delivered successfully.");
        }

        public override void UpdateDeliveryStatus(string status)
        {
            base.UpdateDeliveryStatus(status);
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine("Destination Country: " + DestinationCountry);
            Console.WriteLine("Customs Charge: Rs." + CustomsCharge);
            Console.WriteLine("International Shipping Charge: Rs." + InternationalShippingCharge);
        }
    }
}
