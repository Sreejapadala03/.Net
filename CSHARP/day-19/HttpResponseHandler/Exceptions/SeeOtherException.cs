
namespace HttpResponseHandler.Exceptions;

public class SeeOtherException : RedirectionException
{
    public SeeOtherException(string url, string redirectUrl)
        : base(303, "See Other", url, redirectUrl,
            "See the requested resource at another location.") { }
}
