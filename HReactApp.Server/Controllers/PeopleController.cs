using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using HReactApp.Server.Models;
using HReactApp.Server.Data;
using Microsoft.EntityFrameworkCore;

namespace HReactApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleController : ControllerBase
    {
        private readonly AppDBContext _context;
        public PeopleController(AppDBContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetPeople()
        {
            try
            {
                var people = await _context.People.ToListAsync();
                return Ok(people);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("{Id}")]
        public async Task<IActionResult> GetPerson(int Id)
        {
            try
            {
                if (Id <= 0)
                {
                    return BadRequest("Invalid ID");
                }
                var person = await _context.People.FindAsync(Id);
                if (person is null)
                {
                    return NotFound();
                }
                return Ok(person);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> AddPerson(Person person)
        {
            try
            {
                if (person == null)
                    return BadRequest("No data");

                _context.People.Add(person);
                await _context.SaveChangesAsync();
                return CreatedAtAction(nameof(GetPerson), new { person.Id }, person);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("bulk")]
        public async Task<IActionResult> AddPeople(List<Person> persons)
        {
            try
            {
                if (persons == null)
                    return BadRequest("No data");

                _context.People.AddRange(persons);
                await _context.SaveChangesAsync();
                return Ok(persons);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("{Id}")]
        public async Task<IActionResult> UpdatePerson(int Id, Person person)
        {
            try
            {
                var existingPerson = await _context.People.FindAsync(Id);

                if (existingPerson == null)
                {
                    return NotFound("Given Person is not Found, Please try again with another Id");
                }

                existingPerson.FirstName = person.FirstName;
                existingPerson.lastName = person.lastName;

                await _context.SaveChangesAsync();
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{Id}")]
        public async Task<IActionResult> DeletePerson(int Id)
        {
            try
            {
                var person = await _context.People.FindAsync(Id);
                if (person is null)
                {
                    return NotFound();
                }
                _context.People.Remove(person);
                await _context.SaveChangesAsync();
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
