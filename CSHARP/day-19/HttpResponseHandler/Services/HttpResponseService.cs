
using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Models;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private int totalRequests;
    private int successfulResponses;
    private int redirectionResponses;
    private int clientErrors;
    private int serverErrors;

    private readonly List<RequestHistory> requestHistory = new();

    private readonly string redirectUrl = "/api/v2/profile";

    // Process a request
    public ApiResponse? ProcessRequest(int statusCode, string requestUrl)
    {
        try
        {
            ApiResponse response = HandleResponse(statusCode, requestUrl);

            if (statusCode >= 200 && statusCode <= 299)
                successfulResponses++;
            else
                redirectionResponses++;

            AddHistory(statusCode, GetStatusName(statusCode),
                requestUrl, statusCode < 300 ? "Success" : "Redirection",
                response.Message);

            DisplayResponse(response);

            return response;
        }
        catch (HttpResponseException ex)
        {
            if (ex.StatusCode >= 400 && ex.StatusCode <= 499)
                clientErrors++;
            else if (ex.StatusCode >= 500 && ex.StatusCode <= 599)
                serverErrors++;
            else if (ex.StatusCode >= 300 && ex.StatusCode <= 399)
                redirectionResponses++;

            AddHistory(ex.StatusCode, ex.StatusName,
                ex.RequestUrl, GetCategory(ex.StatusCode), ex.Message);

            throw;
        }
        finally
        {
            totalRequests++;

            Console.WriteLine("\nRequest execution completed.");
            Console.WriteLine($"Request execution timestamp: {DateTime.Now}");
            Console.WriteLine($"Total processed requests: {totalRequests}");
        }
    }

    // Handle HTTP status codes
    public ApiResponse HandleResponse(int statusCode, string requestUrl)
    {
        switch (statusCode)
        {
            // Successful responses
            case 200:
                return CreateResponse(200, "OK",
                    "Request processed successfully.", new { Result = "Success" });

            case 201:
                return CreateResponse(201, "Created",
                    "Resource created successfully.", new { Result = "Created" });

            case 202:
                return CreateResponse(202, "Accepted",
                    "Request accepted for processing.", new { Result = "Accepted" });

            case 204:
                return CreateResponse(204, "No Content",
                    "Request processed successfully. No content returned.", null);

            // Redirection responses
            case 301:
                throw new MovedPermanentlyException(requestUrl, redirectUrl);

            case 302:
                throw new FoundRedirectException(requestUrl, redirectUrl);

            case 303:
                throw new SeeOtherException(requestUrl, redirectUrl);

            case 304:
                return CreateResponse(304, "Not Modified",
                    "Resource has not changed. Using cached response.",
                    new { Result = "Cached response reused" });

            case 307:
                throw new TemporaryRedirectException(requestUrl, redirectUrl);

            case 308:
                throw new PermanentRedirectException(requestUrl, redirectUrl);

            // Client-side errors
            case 400:
                throw new BadRequestException(requestUrl);

            case 401:
                throw new UnauthorizedException(requestUrl);

            case 403:
                throw new ForbiddenException(requestUrl);

            case 404:
                throw new NotFoundException(requestUrl);

            case 405:
                throw new MethodNotAllowedException(requestUrl);

            case 408:
                throw new RequestTimeoutException(requestUrl);

            case 409:
                throw new ConflictException(requestUrl);

            case 422:
                throw new UnprocessableContentException(requestUrl);

            case 429:
                throw new TooManyRequestsException(requestUrl);

            // Server-side errors
            case 500:
                throw new InternalServerErrorException(requestUrl);

            case 501:
                throw new HttpResponseHandler.Exceptions.NotImplementedException(requestUrl);

            case 502:
                throw new BadGatewayException(requestUrl);

            case 503:
                throw new ServiceUnavailableException(requestUrl);

            case 504:
                throw new GatewayTimeoutException(requestUrl);

            default:
                throw new ArgumentOutOfRangeException(
                    nameof(statusCode),
                    statusCode,
                    "Unsupported HTTP status code.");
        }
    }

    // Create successful API response
    private ApiResponse CreateResponse(
        int code, string name, string message, object? data)
    {
        return new ApiResponse(
            code,
            name,
            message,
            data,
            DateTime.Now);
    }

    // Validate request
    public void ValidateRequest(string requestUrl, bool isValid)
    {
        if (!isValid)
            throw new BadRequestException(requestUrl);
    }

    // Authenticate user
    public void AuthenticateUser(string requestUrl, bool hasToken)
    {
        if (!hasToken)
            throw new UnauthorizedException(requestUrl);
    }

    // Authorize user
    public void AuthorizeUser(string requestUrl, bool isAdmin)
    {
        if (!isAdmin)
            throw new ForbiddenException(requestUrl);
    }

    // Find resource
    public void FindResource(string requestUrl, bool exists)
    {
        if (!exists)
            throw new NotFoundException(requestUrl);
    }

    // Redirect request
    public void RedirectRequest(
        int statusCode, string requestUrl, string newUrl)
    {
        switch (statusCode)
        {
            case 301:
                throw new MovedPermanentlyException(requestUrl, newUrl);

            case 302:
                throw new FoundRedirectException(requestUrl, newUrl);

            case 303:
                throw new SeeOtherException(requestUrl, newUrl);

            case 307:
                throw new TemporaryRedirectException(requestUrl, newUrl);

            case 308:
                throw new PermanentRedirectException(requestUrl, newUrl);

            default:
                throw new ArgumentOutOfRangeException(
                    nameof(statusCode), "Invalid redirection status code.");
        }
    }

    // Display response
    public void DisplayResponse(ApiResponse response)
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("              HTTP RESPONSE");
        Console.WriteLine("========================================");

        Console.WriteLine($"Status Code : {response.StatusCode}");
        Console.WriteLine($"Status Name : {response.StatusName}");
        Console.WriteLine($"Message     : {response.Message}");
        Console.WriteLine($"Timestamp   : {response.Timestamp}");

        if (response.Data == null)
            Console.WriteLine("Data        : No Content");
        else
            Console.WriteLine($"Data        : {response.Data}");
    }

    // Display request history
    public void DisplayRequestHistory()
    {
        Console.WriteLine("\n========== REQUEST HISTORY ==========");

        if (requestHistory.Count == 0)
        {
            Console.WriteLine("No request history available.");
            return;
        }

        foreach (var item in requestHistory)
        {
            Console.WriteLine("------------------------------------");
            Console.WriteLine($"URL        : {item.RequestUrl}");
            Console.WriteLine($"Status     : {item.StatusCode} - {item.StatusName}");
            Console.WriteLine($"Category   : {item.Category}");
            Console.WriteLine($"Message    : {item.Message}");
            Console.WriteLine($"Timestamp  : {item.Timestamp}");
        }
    }

    // Add request to history
    private void AddHistory(
        int code, string name, string url, string category, string message)
    {
        requestHistory.Add(new RequestHistory
        {
            StatusCode = code,
            StatusName = name,
            RequestUrl = url,
            Category = category,
            Timestamp = DateTime.Now,
            Message = message
        });
    }

    // Get response statistics
    public (int TotalRequests, int SuccessfulResponses,
        int RedirectionResponses, int ClientSideErrors,
        int ServerSideErrors) GetResponseStatistics()
    {
        return (
            totalRequests,
            successfulResponses,
            redirectionResponses,
            clientErrors,
            serverErrors
        );
    }

    // Display statistics
    public void DisplayStatistics()
    {
        var stats = GetResponseStatistics();

        Console.WriteLine("\n========== RESPONSE STATISTICS ==========");
        Console.WriteLine($"Total Requests          : {stats.TotalRequests}");
        Console.WriteLine($"Successful Responses    : {stats.SuccessfulResponses}");
        Console.WriteLine($"Redirection Responses   : {stats.RedirectionResponses}");
        Console.WriteLine($"Client-Side Errors      : {stats.ClientSideErrors}");
        Console.WriteLine($"Server-Side Errors      : {stats.ServerSideErrors}");
    }

    // Get category
    private string GetCategory(int code)
    {
        if (code >= 300 && code <= 399)
            return "Redirection";

        if (code >= 400 && code <= 499)
            return "Client Error";

        if (code >= 500 && code <= 599)
            return "Server Error";

        return "Success";
    }

    // Get status name
    private string GetStatusName(int code)
    {
        return code switch
        {
            200 => "OK",
            201 => "Created",
            202 => "Accepted",
            204 => "No Content",
            301 => "Moved Permanently",
            302 => "Found",
            303 => "See Other",
            304 => "Not Modified",
            307 => "Temporary Redirect",
            308 => "Permanent Redirect",
            400 => "Bad Request",
            401 => "Unauthorized",
            403 => "Forbidden",
            404 => "Not Found",
            405 => "Method Not Allowed",
            408 => "Request Timeout",
            409 => "Conflict",
            422 => "Unprocessable Content",
            429 => "Too Many Requests",
            500 => "Internal Server Error",
            501 => "Not Implemented",
            502 => "Bad Gateway",
            503 => "Service Unavailable",
            504 => "Gateway Timeout",
            _ => "Unknown"
        };
    }
}
