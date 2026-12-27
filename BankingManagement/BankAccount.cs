
using System;
using System.Collections.Generic;

namespace BankingManagement
{
    class BankTransaction
    {
        public int TransactionID { get; set; }
        public string TransactionType { get; set; } = "";
        public decimal Amount { get; set; }
        public DateTime TransactionDate { get; set; }
        public decimal RemainingBalance { get; set; }

        public override string ToString()
        {
            return $"ID: {TransactionID} | Type: {TransactionType} | " +
                   $"Amount: Rs.{Amount:F2} | Date: {TransactionDate} | " +
                   $"Balance: Rs.{RemainingBalance:F2}";
        }
    }

    class BankAccount
    {
        // Instance Variables
        public long accountNumber;
        public string accountHolderName = "";
        public decimal balance;
        public string accountType = "";
        public int age;
        public char gender;
        public bool isActive;

        private string accountPIN = "";

        // Static Variables
        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        private static int nextTransactionID = 1;

        // Constant and Readonly Fields
        public const decimal MINIMUM_BALANCE = 500;
        public const decimal MAXIMUM_WITHDRAWAL = 25000;

        public readonly DateTime accountCreatedDate;

        // Transaction List
        private List<BankTransaction> transactions =
            new List<BankTransaction>();

        // Constructor
        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
        }

        // Create Account
        public void CreateAccount()
        {
            Console.WriteLine("\n===== CREATE BANK ACCOUNT =====");

            Console.Write("Enter Account Number: ");

            while (!long.TryParse(Console.ReadLine(), out accountNumber) ||
                   !ValidateAccountNumber(accountNumber))
            {
                Console.Write("Invalid account number. Enter again: ");
            }

            Console.Write("Enter Account Holder Name: ");
            accountHolderName = Console.ReadLine() ?? "";

            while (string.IsNullOrWhiteSpace(accountHolderName))
            {
                Console.Write("Name cannot be empty. Enter again: ");
                accountHolderName = Console.ReadLine() ?? "";
            }

            Console.Write("Enter Age: ");

            while (!int.TryParse(Console.ReadLine(), out age) || age <= 0)
            {
                Console.Write("Enter a valid age: ");
            }

            Console.Write("Enter Gender (M/F): ");

            int genderValue = Console.Read();

            if (genderValue == -1)
            {
                genderValue = 'U';
            }

            gender = char.ToUpper((char)genderValue);

            Console.WriteLine("Gender character integer value: " +
                              genderValue);

            // Consume the remaining input line
            Console.ReadLine();

            Console.WriteLine("\nSelect Account Type:");
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");

            Console.Write("Enter choice: ");

            int choice;

            while (!int.TryParse(Console.ReadLine(), out choice) ||
                   choice < 1 || choice > 3)
            {
                Console.Write("Enter a valid choice (1-3): ");
            }

            switch (choice)
            {
                case 1:
                    accountType = "Savings";
                    break;

                case 2:
                    accountType = "Current";
                    break;

                case 3:
                    accountType = "Salary";
                    break;
            }

            Console.Write("Enter Initial Balance (Minimum Rs.500): ");

            while (!decimal.TryParse(Console.ReadLine(), out balance) ||
                   balance < MINIMUM_BALANCE)
            {
                Console.Write("Enter at least Rs.500: ");
            }

            Console.Write("Set a 4-digit Account PIN: ");

            while (true)
            {
                accountPIN = Console.ReadLine() ?? "";

                if (accountPIN.Length == 4 &&
                    int.TryParse(accountPIN, out _))
                {
                    break;
                }

                Console.Write("Enter a valid 4-digit PIN: ");
            }

            isActive = true;
            totalAccounts++;

            Console.WriteLine("\nAccount Created Successfully!");
            DisplayAccountDetails();
        }

        // PIN Verification using while loop
        public bool Authenticate()
        {
            int attempts = 0;

            while (attempts < 3)
            {
                Console.Write("Enter Account PIN: ");

                string enteredPIN = Console.ReadLine() ?? "";

                if (enteredPIN == accountPIN)
                {
                    Console.WriteLine("Authentication Successful!");
                    break;
                }
                else
                {
                    attempts++;

                    Console.WriteLine("Incorrect PIN. Attempts left: " +
                                      (3 - attempts));
                }
            }

            if (attempts == 3)
            {
                Console.WriteLine("Account Temporarily Locked");
                return false;
            }

            return true;
        }

        // Deposit
        public void Deposit(decimal amount)
        {
            if (isActive)
            {
                if (amount > 0)
                {
                    decimal previousBalance = balance;

                    balance += amount;

                    RecordTransaction("Deposit", amount);

                    Console.WriteLine("\nTransaction Completed Successfully!");
                    Console.WriteLine("Previous Balance: Rs." +
                                      previousBalance);
                    Console.WriteLine("Updated Balance: Rs." + balance);
                }
                else
                {
                    Console.WriteLine("Invalid deposit amount!");
                }
            }
            else
            {
                Console.WriteLine("Account is inactive!");
            }
        }

        // Withdraw using nested if-else
        public void Withdraw(decimal amount)
        {
            if (isActive)
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (amount <= balance)
                        {
                            if (balance - amount >= MINIMUM_BALANCE)
                            {
                                balance -= amount;

                                RecordTransaction("Withdrawal", amount);

                                Console.WriteLine(
                                    "\nWithdrawal Successful!");

                                Console.WriteLine(
                                    "Remaining Balance: Rs." + balance);
                            }
                            else
                            {
                                Console.WriteLine(
                                    "Minimum balance of Rs.500 required!");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Insufficient Balance!");
                        }
                    }
                    else
                    {
                        Console.WriteLine(
                            "Maximum withdrawal limit is Rs.25000!");
                    }
                }
                else
                {
                    Console.WriteLine("Invalid withdrawal amount!");
                }
            }
            else
            {
                Console.WriteLine("Account is inactive!");
            }
        }

        // Check Balance
        public decimal CheckBalance()
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive!");
                return balance;
            }

            Console.WriteLine("Available Balance: Rs." + balance);

            return balance;
        }

        // Display Account Details
        public void DisplayAccountDetails()
        {
            if (!isActive)
            {
                Console.WriteLine("WARNING: Account is inactive!");
                return;
            }

            Console.WriteLine("\n====================================");
            Console.WriteLine("       BANK ACCOUNT DETAILS");
            Console.WriteLine("====================================");

            Console.WriteLine("Bank Name          : " + bankName);
            Console.WriteLine("Account Number     : " + accountNumber);
            Console.WriteLine("Account Holder     : " + accountHolderName);
            Console.WriteLine("Account Type       : " + accountType);
            Console.WriteLine("Balance            : Rs." + balance);
            Console.WriteLine("Age                : " + age);
            Console.WriteLine("Gender             : " + gender);
            Console.WriteLine("Account Status     : Active");
            Console.WriteLine("Customer Category  : " + GetCustomerCategory());
            Console.WriteLine("Account Created    : " + accountCreatedDate);

            Console.WriteLine("====================================");
        }

        // Display Transaction History using foreach
        public void DisplayTransactions()
        {
            Console.WriteLine("\n===== TRANSACTION HISTORY =====");

            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions available.");
                return;
            }

            foreach (BankTransaction transaction in transactions)
            {
                Console.WriteLine(transaction);
            }
        }

        // Record Successful Transaction
        private void RecordTransaction(string type, decimal amount)
        {
            BankTransaction transaction = new BankTransaction();

            transaction.TransactionID = nextTransactionID++;
            transaction.TransactionType = type;
            transaction.Amount = amount;
            transaction.TransactionDate = DateTime.Now;
            transaction.RemainingBalance = balance;

            transactions.Add(transaction);

            totalTransactions++;
        }

        // Customer Category using else-if
        public string GetCustomerCategory()
        {
            if (balance >= 100000)
            {
                return "Platinum";
            }
            else if (balance >= 50000)
            {
                return "Gold";
            }
            else if (balance >= 10000)
            {
                return "Silver";
            }
            else
            {
                return "Regular";
            }
        }

        // Switch Expression for Interest Rate
        public decimal GetInterestRate()
        {
            return accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };
        }

        // Calculate Interest and Project Balance
        public decimal CalculateInterest()
        {
            decimal rate = GetInterestRate();

            decimal interest = CalculateAnnualInterest(balance, rate);

            Console.WriteLine("\n===== INTEREST DETAILS =====");
            Console.WriteLine("Account Type: " + accountType);
            Console.WriteLine("Annual Interest Rate: " + rate + "%");
            Console.WriteLine("Annual Interest: Rs." + interest);

            decimal projectedBalance = balance;

            Console.WriteLine("\n===== FIVE YEAR PROJECTION =====");

            for (int year = 1; year <= 5; year++)
            {
                decimal yearlyInterest =
                    CalculateAnnualInterest(projectedBalance, rate);

                projectedBalance += yearlyInterest;

                Console.WriteLine(
                    "Year " + year + " Balance: Rs." +
                    projectedBalance.ToString("F2"));
            }

            return interest;
        }

        // Pass by Value
        public static decimal CalculateAnnualInterest(
            decimal amount, decimal rate)
        {
            decimal interest = amount * rate / 100;

            return interest;
        }

        // Ref Parameter
        public static void UpdateBalance(
            ref decimal amount, decimal transactionAmount)
        {
            amount += transactionAmount;
        }

        // Out Parameters
        public static void CalculateLoanDetails(
            decimal principal,
            decimal rate,
            int years,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest = principal * rate * years / 100;

            totalRepayment = principal + totalInterest;

            monthlyInstallment = totalRepayment / (years * 12);
        }

        // Fund Transfer
        public void TransferAmount(
            BankAccount receiver, decimal amount)
        {
            if (receiver == null || receiver == this)
            {
                Console.WriteLine("Invalid receiver account!");
                return;
            }

            if (!isActive || !receiver.isActive)
            {
                Console.WriteLine("One or both accounts are inactive!");
                return;
            }

            if (amount <= 0)
            {
                Console.WriteLine("Invalid transfer amount!");
                return;
            }

            if (balance - amount < MINIMUM_BALANCE)
            {
                Console.WriteLine(
                    "Insufficient balance! Minimum balance must be maintained.");
                return;
            }

            decimal previousBalance = balance;

            balance -= amount;
            receiver.balance += amount;

            RecordTransaction("Transfer Sent", amount);

            receiver.RecordTransaction("Transfer Received", amount);

            Console.WriteLine("\nTransfer Successful!");
            Console.WriteLine("Amount Transferred: Rs." + amount);
            Console.WriteLine("Sender Previous Balance: Rs." +
                              previousBalance);
            Console.WriteLine("Sender Remaining Balance: Rs." + balance);
            Console.WriteLine("Receiver Updated Balance: Rs." +
                              receiver.balance);
        }

        // Static Method - Display Bank Name
        public static void DisplayBankName()
        {
            Console.WriteLine("\nBank Name: " + bankName);
        }

        // Static Method - Validate Account Number
        public static bool ValidateAccountNumber(long number)
        {
            return number > 0;
        }

        // Static Method - Display Statistics
        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n===== BANK STATISTICS =====");

            Console.WriteLine("Bank Name: " + bankName);
            Console.WriteLine("Total Accounts: " + totalAccounts);
            Console.WriteLine("Total Transactions: " + totalTransactions);
        }

        // Static Method - Display Menu
        public static void DisplayMenu()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("    BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");

            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Exit");

            Console.WriteLine("====================================");
            Console.Write("Enter your choice: ");
        }
    }
}
