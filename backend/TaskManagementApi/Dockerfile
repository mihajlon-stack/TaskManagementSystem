FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build-env
WORKDIR /app

COPY TaskManagementApi.csproj ./
RUN dotnet restore TaskManagementApi.csproj

# Copy the rest of the application files
COPY . ./

RUN dotnet publish TaskManagementApi.csproj -c Release -o out

# Build the runtime image using a lightweight ASP.NET Core footprint
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build-env /app/out .

# Expose port 5174 for our HTTP traffic
EXPOSE 5174
ENV ASPNETCORE_URLS=http://+:5174

# Run the API
ENTRYPOINT ["dotnet", "TaskManagementApi.dll"]