
using System;

namespace VehicleRentalSystem
{
    public class Rental
    {
        private static int nextBookingId = 1001;

        public int BookingId { get; private set; }
        public Vehicle Vehicle { get; set; }
        public Customer Customer { get; set; }
        public int RentalDays { get; set; }
        public decimal DiscountPercentage { get; set; }
        public decimal AdditionalCharges { get; set; }
        public bool IsReturned { get; set; }

        // Computed properties
        public decimal TotalRentalAmount =>
            Vehicle.RentalPricePerDay * RentalDays;

        public decimal GSTAmount =>
            TotalRentalAmount * Vehicle.GST_RATE / 100;

        public decimal VehicleExtraCharge
        {
            get
            {
                if (Vehicle is Car)
                    return 500;

                if (Vehicle is Bike)
                    return 100;

                if (Vehicle is Truck)
                    return 1000;

                return 0;
            }
        }

        public decimal Subtotal =>
            TotalRentalAmount + VehicleExtraCharge + AdditionalCharges;

        public decimal DiscountAmount =>
            Subtotal * DiscountPercentage / 100;

        public decimal TaxableAmount =>
            Subtotal - DiscountAmount;

        public decimal GSTForInvoice =>
            TaxableAmount * Vehicle.GST_RATE / 100;

        public decimal FinalRentalAmount =>
            TaxableAmount + GSTForInvoice;

        public Rental(Vehicle vehicle, Customer customer,
            int rentalDays, decimal discountPercentage,
            decimal additionalCharges)
        {
            BookingId = nextBookingId++;
            Vehicle = vehicle;
            Customer = customer;
            RentalDays = rentalDays;
            DiscountPercentage = discountPercentage;
            AdditionalCharges = additionalCharges;
            IsReturned = false;
        }

        public void DisplayInvoice()
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("             RENTAL INVOICE");
            Console.WriteLine("========================================");

            Console.WriteLine("Booking ID: " + BookingId);
            Console.WriteLine("Customer Name: " + Customer.CustomerName);
            Console.WriteLine("Vehicle Name: " + Vehicle.VehicleName);
            Console.WriteLine("Rental Days: " + RentalDays);

            Console.WriteLine("----------------------------------------");
            Console.WriteLine("Base Rental Amount: Rs. " + TotalRentalAmount);
            Console.WriteLine("Vehicle Extra Charge: Rs. " + VehicleExtraCharge);
            Console.WriteLine("Additional Charges: Rs. " + AdditionalCharges);
            Console.WriteLine("Subtotal: Rs. " + Subtotal);
            Console.WriteLine("Discount (" + DiscountPercentage +
                "%): Rs. " + DiscountAmount);
            Console.WriteLine("Taxable Amount: Rs. " + TaxableAmount);
            Console.WriteLine("GST (18%): Rs. " + GSTForInvoice);

            Console.WriteLine("----------------------------------------");
            Console.WriteLine("FINAL RENTAL AMOUNT: Rs. " + FinalRentalAmount);
            Console.WriteLine("========================================");
        }
    }
}
