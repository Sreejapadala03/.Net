
namespace HttpResponseHandler.Exceptions;

public class FoundRedirectException : RedirectionException
{
    public FoundRedirectException(string url, string redirectUrl)
        : base(302, "Found", url, redirectUrl,
            "The requested resource was temporarily found at another location.") { }
}
