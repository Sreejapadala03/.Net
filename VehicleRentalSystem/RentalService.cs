#nullable disable
using System;
using System.Collections.Generic;
using System.Linq;

namespace VehicleRentalSystem
{
    public class RentalService
    {
        private List<Vehicle> vehicles;

        public RentalService(List<Vehicle> vehicles)
        {
            this.vehicles = vehicles;
        }

        // STATIC METHOD OVERLOADING

        public static decimal CalculateBill(decimal price)
        {
            return price + Vehicle.CalculateGST(price);
        }

        public static decimal CalculateBill(decimal price, int days)
        {
            decimal amount = price * days;
            return amount + Vehicle.CalculateGST(amount);
        }

        public static decimal CalculateBill(
            decimal price, int days, decimal discount)
        {
            decimal amount = price * days;
            decimal discountAmount = amount * discount / 100;
            decimal taxableAmount = amount - discountAmount;

            return taxableAmount +
                Vehicle.CalculateGST(taxableAmount);
        }

        // NON-STATIC METHOD OVERLOADING

        public Vehicle SearchVehicle(int vehicleId)
        {
            return vehicles.FirstOrDefault(
                v => v.VehicleId == vehicleId);
        }

        public Vehicle SearchVehicle(string vehicleName)
        {
            return vehicles.FirstOrDefault(
                v => v.VehicleName.Equals(
                    vehicleName, StringComparison.OrdinalIgnoreCase));
        }

        public Vehicle SearchVehicle(decimal maximumRentalPrice)
        {
            return vehicles.FirstOrDefault(
                v => v.RentalPricePerDay <= maximumRentalPrice);
        }

        // DisplayBooking METHOD OVERLOADING

        public void DisplayBooking(int bookingId, string customerName)
        {
            Console.WriteLine("Booking ID: " + bookingId);
            Console.WriteLine("Customer: " + customerName);
        }

        public void DisplayBooking(string customerName, int bookingId)
        {
            Console.WriteLine("Customer: " + customerName);
            Console.WriteLine("Booking ID: " + bookingId);
        }

        // PARAMS PARAMETER

        public static decimal CalculateTotalAdditionalCharges(
            params decimal[] charges)
        {
            decimal total = 0;

            foreach (decimal charge in charges)
            {
                total += charge;
            }

            return total;
        }

        // NAMED ARGUMENTS

        public Customer RegisterCustomer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            Customer customer = new Customer(
                customerName, email, phoneNumber, age, city);

            Console.WriteLine("Customer registered successfully.");

            return customer;
        }

        // OPTIONAL PARAMETERS

        public Rental BookVehicle(
            List<Customer> customers,
            List<Rental> bookings,
            int vehicleId,
            string customerName,
            int rentalDays = 1,
            bool insuranceRequired = false,
            decimal discountPercentage = 0)
        {
            Vehicle vehicle = SearchVehicle(vehicleId);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
                return null;
            }

            if (!vehicle.IsAvailable)
            {
                Console.WriteLine("Vehicle is not available.");
                return null;
            }

            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine("Invalid rental duration.");
                return null;
            }

            if (discountPercentage < 0 || discountPercentage > 100)
            {
                Console.WriteLine("Invalid discount percentage.");
                return null;
            }

            Customer customer = customers.FirstOrDefault(
                c => c.CustomerName.Equals(
                    customerName, StringComparison.OrdinalIgnoreCase));

            if (customer == null)
            {
                Console.WriteLine("Customer not registered.");
                return null;
            }

            decimal additionalCharges = insuranceRequired
                ? CalculateTotalAdditionalCharges(500)
                : CalculateTotalAdditionalCharges();

            Rental rental = new Rental(
                vehicle, customer, rentalDays,
                discountPercentage, additionalCharges);

            vehicle.RentVehicle();

            bookings.Add(rental);

            Vehicle.totalBookings++;
            Vehicle.totalRevenue += rental.FinalRentalAmount;

            Console.WriteLine("\nVehicle Booked Successfully!");

            rental.DisplayInvoice();

            return rental;
        }
    }
}
