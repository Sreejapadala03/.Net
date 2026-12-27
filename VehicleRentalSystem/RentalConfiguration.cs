
namespace VehicleRentalSystem
{
    public class RentalConfiguration
    {
        public decimal DefaultRentalPrice { get; private set; }
        public decimal GSTPercentage { get; private set; }
        public int MaximumRentalDays { get; private set; }

        // Private Constructor
        private RentalConfiguration()
        {
            DefaultRentalPrice = 500;
            GSTPercentage = 18;
            MaximumRentalDays = 30;
        }

        // Static Factory Method
        public static RentalConfiguration CreateConfiguration()
        {
            return new RentalConfiguration();
        }

        public void DisplayConfiguration()
        {
            System.Console.WriteLine("\nRental Configuration");
            System.Console.WriteLine("Default Price: Rs. " + DefaultRentalPrice);
            System.Console.WriteLine("GST: " + GSTPercentage + "%");
            System.Console.WriteLine("Maximum Days: " + MaximumRentalDays);
        }
    }
}
