using System.Runtime.InteropServices;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using System.Security.Cryptography.X509Certificates;
using System.Net.WebSockets;
using System.Text;
using Microsoft.AspNetCore.Server.HttpSys;

string relativeWebRoot = Path.Combine(Directory.GetCurrentDirectory(), "..", "..", "webserver", "www");
var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    WebRootPath = relativeWebRoot
});
const string CorsPolicy = nameof(CorsPolicy);
string hostname = Environment.GetEnvironmentVariable("E2E_SERVER_ADDRESS") ?? "127.0.0.1";
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: CorsPolicy,
                      policy  =>
                      {
                          policy.WithOrigins(
                            $"http://{hostname}:5000",
                            $"https://{hostname}:5001",
                            $"http://{hostname}:5002",
                            $"https://{hostname}:5003")
                            .AllowAnyHeader()
                            .AllowAnyMethod()
                            .AllowCredentials();
                      });
});

bool isWindows = RuntimeInformation.IsOSPlatform(OSPlatform.Windows);
const string AuthenticatedUserPolicy = nameof(AuthenticatedUserPolicy);

if (isWindows)
{
    builder.Services.AddAuthentication(HttpSysDefaults.AuthenticationScheme);
    
    builder.WebHost.UseHttpSys(options =>
    {
        options.Authentication.Schemes =
            AuthenticationSchemes.NTLM |
            AuthenticationSchemes.Negotiate;
        options.Authentication.AllowAnonymous = true;
        options.UrlPrefixes.Add($"http://{hostname}:5000/");
        options.UrlPrefixes.Add($"https://{hostname}:5001/");

        options.UrlPrefixes.Add($"http://{hostname}:5002/");
        options.UrlPrefixes.Add($"https://{hostname}:5003/");
    });

    builder.Services.AddAuthorization(options =>
    {
        options.AddPolicy(AuthenticatedUserPolicy, policy => policy.RequireAuthenticatedUser());
    });
} else
{
    string certPemPath = Path.Combine(Directory.GetCurrentDirectory(), "..", "..", "commonjs", ".http-mitm-proxy", "certs", "localhost.pem");
    string certKeyPath = Path.Combine(Directory.GetCurrentDirectory(), "..", "..", "commonjs", ".http-mitm-proxy", "keys", "localhost.key");
    var cert = X509Certificate2.CreateFromPemFile(certPemPath, certKeyPath);

    // Setup only ports without auth
    builder.WebHost.ConfigureKestrel(options =>
    {
        options.ListenLocalhost(5002);
        options.ListenLocalhost(5003, listen =>
        {
            listen.UseHttps(cert);
        });
    });          
}

var app = builder.Build();

app.UseCors(CorsPolicy);
app.UseWebSockets(new WebSocketOptions
{
    KeepAliveInterval = TimeSpan.FromSeconds(30),
    KeepAliveTimeout = TimeSpan.FromSeconds(10)
});

if (isWindows)
{
    app.UseAuthentication();
    app.Use(async (context, next) =>
    {
        if (context.Connection.LocalPort == 5000 || context.Connection.LocalPort == 5001)
        {
            var authService = context.RequestServices
                .GetRequiredService<IAuthorizationService>();

            var result = await authService.AuthorizeAsync(
                context.User,
                null,
                AuthenticatedUserPolicy);

            if (!result.Succeeded)
            {
                await context.ChallengeAsync();
                return;
            }
        }

        await next();
    });
}


const string LongReply = 
  "OK\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789\n";

app.MapGet("/", () => TypedResults.LocalRedirect("/index.html"));

app.MapGet("/api/get", 
    Results<Ok<string>, JsonHttpResult<GetResultType>> (HttpContext httpContext) =>
{
    if (httpContext.Request.Query?.ContainsKey("id") == true)
    {
        var result = new GetResultType { id = httpContext.Request.Query["id"] };
        return TypedResults.Json(result);
    } 
    else
    {
        return TypedResults.Ok(LongReply);
    }
});

app.MapPost("/api/post", 
    async Task<Results<JsonHttpResult<PostResultType>, BadRequest<string>>> 
    (HttpContext httpContext) =>
{
    var model = await httpContext.Request.ReadFromJsonAsync<PostResultType>(httpContext.RequestAborted);
    if (model == null) return TypedResults.BadRequest("Cannot parse model");
    model.reply = "OK ÅÄÖéß";
    return TypedResults.Json(model);
});

app.MapPut("/api/put", 
    async Task<Results<JsonHttpResult<PostResultType>, BadRequest<string>>> 
    (HttpContext httpContext) =>
{
    var model = await httpContext.Request.ReadFromJsonAsync<PostResultType>(httpContext.RequestAborted);
    if (model == null) return TypedResults.BadRequest("Cannot parse model");
    model.reply = "OK ÅÄÖéß";
    return TypedResults.Json(model);
});

app.MapDelete("/api/delete", 
    Results<Ok<string>, JsonHttpResult<GetResultType>> (HttpContext httpContext) =>
{
    if (httpContext.Request.Query?.ContainsKey("id") == true)
    {
        var result = new GetResultType { id = httpContext.Request.Query["id"] };
        return TypedResults.Json(result);
    } 
    else
    {
        return TypedResults.Ok(LongReply);
    }
});

app.MapPost("/api/quit", 
    (HttpContext httpContext) =>
{
    Task.Run(async () =>
    {
        await Task.Delay(TimeSpan.FromMilliseconds(200));
        app.Lifetime.StopApplication();
    });

    return TypedResults.Ok("OK, stopping servers");
});

app.Map("/ws/echo", async (HttpContext context) => {
    using var webSocket = await context.WebSockets.AcceptWebSocketAsync();
    using var linkedCts = CancellationTokenSource.CreateLinkedTokenSource(
        context.RequestAborted,
        app.Lifetime.ApplicationStopping
    );
    var token = linkedCts.Token;
    var buffer = new byte[4096];
    while (!token.IsCancellationRequested && webSocket.State == WebSocketState.Open)
    {
        var result = await webSocket.ReceiveAsync(buffer, cancellationToken: token);
        if (result.MessageType == WebSocketMessageType.Close) break;

        var message = Encoding.UTF8.GetString(buffer, 0, result.Count);
        app.Logger.LogDebug("Received: {buffer}", message);
        var response = Encoding.UTF8.GetBytes(message);
        await webSocket.SendAsync(response, WebSocketMessageType.Text, true, cancellationToken: token);
    }
    if (webSocket.State == WebSocketState.CloseReceived)
    {
        await webSocket.CloseAsync(WebSocketCloseStatus.NormalClosure, "Closed", token);
    }
    app.Logger.LogDebug("WebSocket closed");
});

app.UseStaticFiles();
app.Run();

public class GetResultType
{
    public string? id {get;set;}
}

public class PostResultType
{
    public string? ntlmHost {get;set;}
    public string? reply {get;set;}
}

