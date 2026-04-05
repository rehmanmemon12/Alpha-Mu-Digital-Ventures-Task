using System.Net;
using Microsoft.AspNetCore.Mvc;
using VehicleApi.Models;

namespace VehicleApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VehiclesController : ControllerBase
{
    // Shared in-memory list (thread-safe for demo purposes via lock).
    private static readonly List<Vehicle> _vehicles = new()
    {
        new Vehicle { Id = 1, Make = "Toyota", Model = "Camry", Year = 2022 },
        new Vehicle { Id = 2, Make = "Honda", Model = "Civic", Year = 2023 },
        new Vehicle { Id = 3, Make = "Ford", Model = "Mustang", Year = 2021 }
    };

    private static readonly object _lock = new();
    private static int _nextId = 4;

    /// <summary>
    /// Returns the current list of vehicles.
    /// </summary>
    [HttpGet]
    public ActionResult<IEnumerable<Vehicle>> GetAll()
    {
        lock (_lock)
        {
            return Ok(_vehicles.ToList());
        }
    }

    /// <summary>
    /// Adds a new vehicle. All fields are required and validated.
    /// </summary>
    [HttpPost]
    public ActionResult<Vehicle> Add([FromBody] Vehicle vehicle)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        // HTML-encode string fields to prevent stored XSS.
        vehicle.Make = WebUtility.HtmlEncode(vehicle.Make.Trim());
        vehicle.Model = WebUtility.HtmlEncode(vehicle.Model.Trim());

        lock (_lock)
        {
            vehicle.Id = _nextId++;
            _vehicles.Add(vehicle);
        }

        return CreatedAtAction(nameof(GetAll), new { id = vehicle.Id }, vehicle);
    }
}
