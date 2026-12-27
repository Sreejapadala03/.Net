
using System;
using System.Linq;

namespace VehicleRentalSystem
{
    public class Customer
    {
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string PhoneNumber { get; set; }
        public int Age { get; set; }
        public string City { get; set; }

        public bool IsPinValid { get; private set; }

        // Write-only property
       private string customerPin = "";

        public string CustomerPin
        {
            set
            {
                if (value != null &&
                    value.Length == 4 &&
                    value.All(char.IsDigit))
                {
                    customerPin = value;
                    IsPinValid = true;
                }
                else
                {
                    IsPinValid = false;
                    Console.WriteLine("Invalid PIN! Enter exactly 4 digits.");
                }
            }
        }

        public Customer(string customerName, string email,
            string phoneNumber, int age, string city)
        {
            CustomerName = customerName;
            CustomerEmail = email;
            PhoneNumber = phoneNumber;
            Age = age;
            City = city;

            CustomerPin = "1234";
        }

        public void DisplayCustomerDetails()
        {
            Console.WriteLine("\n========== CUSTOMER DETAILS ==========");
            Console.WriteLine("Customer Name: " + CustomerName);
            Console.WriteLine("Email: " + CustomerEmail);
            Console.WriteLine("Phone: " + PhoneNumber);
            Console.WriteLine("Age: " + Age);
            Console.WriteLine("City: " + City);
            Console.WriteLine("PIN: Not displayed for security.");
        }
    }
}
