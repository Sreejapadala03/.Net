
namespace HttpResponseHandler.Models;

public class RequestHistory
{
    public int StatusCode { get; set; }
    public string StatusName { get; set; } = "";
    public string RequestUrl { get; set; } = "";
    public string Category { get; set; } = "";
    public DateTime Timestamp { get; set; }
    public string Message { get; set; } = "";
}
