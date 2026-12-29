
using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Services;

class Program
{
    static void Main()
    {
        HttpResponseService service = new HttpResponseService();

        bool running = true;

        while (running)
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("       HTTP RESPONSE HANDLING SYSTEM");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Simulate Successful Response");
            Console.WriteLine("2. Simulate Redirection Response");
            Console.WriteLine("3. Simulate Client-Side Error");
            Console.WriteLine("4. Simulate Server-Side Error");
            Console.WriteLine("5. Enter Custom HTTP Status Code");
            Console.WriteLine("6. Display Request History");
            Console.WriteLine("7. Display Response Statistics");
            Console.WriteLine("8. Exit");
            Console.WriteLine("========================================");
            Console.Write("Enter your choice: ");

            string? input = Console.ReadLine();

            if (!int.TryParse(input, out int choice))
            {
                Console.WriteLine("Please enter a valid number.");
                continue;
            }

            switch (choice)
            {
                case 1:
                    SelectStatusCode(
                        service,
                        new[] { 200, 201, 202, 204 },
                        "/api/profile");
                    break;

                case 2:
                    SelectStatusCode(
                        service,
                        new[] { 301, 302, 303, 304, 307, 308 },
                        "/api/v1/profile");
                    break;

                case 3:
                    SelectStatusCode(
                        service,
                        new[] { 400, 401, 403, 404, 405, 408, 409, 422, 429 },
                        "/api/admin/dashboard");
                    break;

                case 4:
                    SelectStatusCode(
                        service,
                        new[] { 500, 501, 502, 503, 504 },
                        "/api/reports");
                    break;

                case 5:
                    Console.Write("Enter HTTP status code: ");

                    if (int.TryParse(Console.ReadLine(), out int code))
                        ProcessRequest(service, code, "/api/custom");
                    else
                        Console.WriteLine("Invalid status code.");
                    break;

                case 6:
                    service.DisplayRequestHistory();
                    break;

                case 7:
                    service.DisplayStatistics();
                    break;

                case 8:
                    running = false;
                    Console.WriteLine("Thank you for using HTTP Response Handling System.");
                    break;

                default:
                    Console.WriteLine("Invalid choice. Please select 1 to 8.");
                    break;
            }
        }
    }

    static void SelectStatusCode(
        HttpResponseService service,
        int[] codes,
        string url)
    {
        Console.WriteLine("\nAvailable HTTP Status Codes:");

        foreach (int code in codes)
            Console.WriteLine(code);

        Console.Write("\nEnter status code: ");

        if (int.TryParse(Console.ReadLine(), out int selectedCode))
        {
            if (Array.Exists(codes, code => code == selectedCode))
                ProcessRequest(service, selectedCode, url);
            else
                Console.WriteLine("Please select a code from the displayed list.");
        }
        else
        {
            Console.WriteLine("Invalid input.");
        }
    }

    static void ProcessRequest(
        HttpResponseService service, int code, string url)
    {
        try
        {
            service.ProcessRequest(code, url);
        }

        // Exception filters for authentication
        catch (UnauthorizedException ex) when (ex.StatusCode == 401)
        {
            DisplayException(ex);
            Console.WriteLine("Authentication failed. Please provide a valid token.");
        }

        // Exception filters for rate limiting
        catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
        {
            DisplayException(ex);
            Console.WriteLine("Please wait before sending another request.");
        }

        // Exception filters for temporary server failures
        catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
        {
            DisplayException(ex);
            Console.WriteLine("Please try again later.");
        }

        // Exception filters for gateway timeout
        catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
        {
            DisplayException(ex);
            Console.WriteLine("The upstream server did not respond in time.");
        }

        // Specific client exceptions
        catch (BadRequestException ex)
        {
            DisplayException(ex);
        }
        catch (ForbiddenException ex)
        {
            DisplayException(ex);
        }
        catch (NotFoundException ex)
        {
            DisplayException(ex);
        }
        catch (MethodNotAllowedException ex)
        {
            DisplayException(ex);
        }
        catch (RequestTimeoutException ex)
        {
            DisplayException(ex);
        }
        catch (ConflictException ex)
        {
            DisplayException(ex);
        }
        catch (UnprocessableContentException ex)
        {
            DisplayException(ex);
        }

        // Redirection exception
        catch (RedirectionException ex)
        {
            Console.WriteLine("\n========== REDIRECTION RESPONSE ==========");
            DisplayException(ex);
            Console.WriteLine($"Redirect URL : {ex.RedirectUrl}");

            if (ex.StatusCode == 307 || ex.StatusCode == 308)
                Console.WriteLine("HTTP method is preserved during redirection.");
        }

        // Client-side errors
        catch (ClientErrorException ex)
        {
            DisplayException(ex);
        }

        // Server-side errors
        catch (ServerErrorException ex)
        {
            DisplayException(ex);
        }

        // Base HTTP exception
        catch (HttpResponseException ex)
        {
            DisplayException(ex);
        }

        // Unsupported status code
        catch (ArgumentOutOfRangeException ex)
        {
            Console.WriteLine($"\nInvalid status code: {ex.ActualValue}");
            Console.WriteLine(ex.Message);
        }

        // General exception
        catch (Exception ex)
        {
            Console.WriteLine($"Unexpected error: {ex.Message}");
        }
    }

    static void DisplayException(HttpResponseException ex)
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("          HTTP EXCEPTION");
        Console.WriteLine("========================================");
        Console.WriteLine($"Request URL  : {ex.RequestUrl}");
        Console.WriteLine($"Status Code  : {ex.StatusCode}");
        Console.WriteLine($"Status Name  : {ex.StatusName}");
        Console.WriteLine($"Exception   : {ex.GetType().Name}");
        Console.WriteLine($"Message      : {ex.Message}");
        Console.WriteLine($"Timestamp    : {ex.Timestamp}");
    }
}
