
using System;
using System.Collections.Generic;

namespace BankingManagement
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();

            BankAccount.DisplayBankName();

            BankAccount account1 = new BankAccount();
            BankAccount account2 = new BankAccount();

            List<BankAccount> accounts = new List<BankAccount>();

            int choice;

            do
            {
                BankAccount.DisplayMenu();

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Invalid input! Enter a number.");
                    choice = 0;
                    continue;
                }

                switch (choice)
                {
                    case 1:
                    {
                        BankAccount newAccount;

                        if (accounts.Count == 0)
                            newAccount = account1;
                        else if (accounts.Count == 1)
                            newAccount = account2;
                        else
                            newAccount = new BankAccount();

                        newAccount.CreateAccount();
                        accounts.Add(newAccount);

                        break;
                    }

                    case 2:
                    {
                        BankAccount? account = FindAccount(accounts);

                        if (account != null && account.Authenticate())
                        {
                            ProcessMultipleDeposits(account);
                        }

                        break;
                    }

                    case 3:
                    {
                        BankAccount? account = FindAccount(accounts);

                        if (account != null && account.Authenticate())
                        {
                            decimal amount = ReadAmount(
                                "Enter Withdrawal Amount: ");

                            account.Withdraw(amount);
                        }

                        break;
                    }

                    case 4:
                    {
                        BankAccount? account = FindAccount(accounts);

                        if (account != null && account.Authenticate())
                            account.CheckBalance();

                        break;
                    }

                    case 5:
                    {
                        BankAccount? account = FindAccount(accounts);

                        if (account != null && account.Authenticate())
                            account.DisplayAccountDetails();

                        break;
                    }

                    case 6:
                    {
                        BankAccount? account = FindAccount(accounts);

                        if (account != null && account.Authenticate())
                            account.DisplayTransactions();

                        break;
                    }

                    case 7:
                    {
                        BankAccount? account = FindAccount(accounts);

                        if (account != null && account.Authenticate())
                            account.CalculateInterest();

                        break;
                    }

                    case 8:
                    {
                        Console.WriteLine("\n--- SENDER ACCOUNT ---");

                        BankAccount? sender = FindAccount(accounts);

                        if (sender == null || !sender.Authenticate())
                            break;

                        Console.WriteLine("\n--- RECEIVER ACCOUNT ---");

                        BankAccount? receiver = FindAccount(accounts);

                        if (receiver == null)
                            break;

                        decimal amount = ReadAmount(
                            "Enter Transfer Amount: ");

                        sender.TransferAmount(receiver, amount);

                        break;
                    }

                    case 9:
                    {
                        BankAccount.DisplayBankStatistics();

                        DemonstrateParameters();

                        break;
                    }

                    case 10:
                    {
                        Console.WriteLine(
                            "\nThank you for using ABC Bank!");
                        break;
                    }

                    default:
                    {
                        Console.WriteLine(
                            "Invalid menu option! Select between 1 and 10.");
                        break;
                    }
                }

            } while (choice != 10);

            Console.WriteLine("\nPress any key to exit...");
            Console.ReadKey();
        }

        static BankAccount? FindAccount(List<BankAccount> accounts)
        {
            if (accounts.Count == 0)
            {
                Console.WriteLine("No bank accounts available.");
                return null;
            }

            Console.Write("Enter Account Number: ");

            if (!long.TryParse(Console.ReadLine(), out long number))
            {
                Console.WriteLine("Invalid account number!");
                return null;
            }

            foreach (BankAccount account in accounts)
            {
                if (account.accountNumber == number)
                    return account;
            }

            Console.WriteLine("Account not found!");
            return null;
        }

        static decimal ReadAmount(string message)
        {
            decimal amount;

            Console.Write(message);

            while (!decimal.TryParse(Console.ReadLine(), out amount))
                Console.Write("Invalid amount! Enter again: ");

            return amount;
        }

        static void ProcessMultipleDeposits(BankAccount account)
        {
            Console.Write("How many deposits do you want to make? ");

            if (!int.TryParse(Console.ReadLine(), out int count) ||
                count <= 0)
            {
                Console.WriteLine("Invalid number of deposits!");
                return;
            }

            for (int i = 1; i <= count; i++)
            {
                Console.Write("\nEnter Deposit Amount " + i + ": ");

                if (!decimal.TryParse(
                    Console.ReadLine(), out decimal amount) || amount <= 0)
                {
                    Console.WriteLine(
                        "Invalid deposit amount! Skipping this transaction.");
                    continue;
                }

                account.Deposit(amount);
            }
        }

        static void DemonstrateParameters()
        {
            Console.WriteLine("\n===== METHOD PARAMETER DEMONSTRATION =====");

            decimal originalBalance = 10000;
            decimal interestRate = 4;

            decimal interest = BankAccount.CalculateAnnualInterest(
                originalBalance, interestRate);

            Console.WriteLine("\n--- PASS BY VALUE ---");
            Console.WriteLine("Original Balance: Rs." + originalBalance);
            Console.WriteLine("Interest Rate: " + interestRate + "%");
            Console.WriteLine("Interest Amount: Rs." + interest);
            Console.WriteLine("Original Balance After Method: Rs." +
                              originalBalance);

            decimal balance = 5000;
            decimal depositAmount = 2000;

            Console.WriteLine("\n--- REF PARAMETER ---");
            Console.WriteLine("Original Balance: Rs." + balance);

            BankAccount.UpdateBalance(ref balance, depositAmount);

            Console.WriteLine("Updated Balance: Rs." + balance);

            decimal loanAmount = 100000;
            decimal rate = 10;
            int years = 2;

            BankAccount.CalculateLoanDetails(
                loanAmount,
                rate,
                years,
                out decimal totalInterest,
                out decimal totalRepayment,
                out decimal monthlyInstallment);

            Console.WriteLine("\n--- OUT PARAMETER ---");
            Console.WriteLine("Loan Amount: Rs." + loanAmount);
            Console.WriteLine("Total Interest: Rs." + totalInterest);
            Console.WriteLine("Total Repayment: Rs." + totalRepayment);
            Console.WriteLine("Monthly Installment: Rs." +
                              monthlyInstallment);
        }
    }
}
