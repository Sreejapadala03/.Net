
using CourierManagement.Exceptions;

namespace CourierManagement.Utilities
{
    public static class InputHelper
    {
        public static string ReadString(string message)
        {
            while (true)
            {
                Console.Write(message);
                string? value = Console.ReadLine();

                if (!string.IsNullOrWhiteSpace(value))
                    return value.Trim();

                Console.WriteLine("Input cannot be empty. Try again.");
            }
        }

        public static int ReadInt(string message)
        {
            while (true)
            {
                try
                {
                    Console.Write(message);
                    return int.Parse(Console.ReadLine()!);
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid integer.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Number is outside the allowed range.");
                }
                finally
                {
                    Console.WriteLine("Input operation completed.");
                }
            }
        }

        public static double ReadWeight()
        {
            while (true)
            {
                try
                {
                    Console.Write("Enter Package Weight (kg): ");

                    double weight = double.Parse(Console.ReadLine()!);

                    if (weight <= 0 || weight > 50)
                    {
                        throw new InvalidWeightException(
                            "Package weight must be greater than 0 and not exceed 50 kg.");
                    }

                    return weight;
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a numeric weight.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Entered weight is too large.");
                }
                catch (InvalidWeightException ex)
                {
                    Console.WriteLine("\nException: InvalidWeightException");
                    Console.WriteLine("Message: " + ex.Message);
                    Console.WriteLine("Please enter a valid package weight.");
                }
                finally
                {
                    Console.WriteLine("Weight validation completed.");
                }
            }
        }

        public static decimal ReadDecimal(string message)
        {
            while (true)
            {
                try
                {
                    Console.Write(message);
                    return decimal.Parse(Console.ReadLine()!);
                }
                catch (FormatException)
                {
                    Console.WriteLine("Please enter a valid amount.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine("Amount is outside the allowed range.");
                }
            }
        }

        public static void ValidateDestination(
            string source, string destination)
        {
            if (string.IsNullOrWhiteSpace(destination) ||
                string.Equals(source.Trim(), destination.Trim(),
                    StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidDestinationException(
                    "Please provide a valid shipment destination.");
            }
        }
    }
}
