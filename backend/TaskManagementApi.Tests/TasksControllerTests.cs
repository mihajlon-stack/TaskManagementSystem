using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManagementApi.Controllers;
using TaskManagementApi.Data;
using TaskManagementApi.Models;

namespace TaskManagementApi.Tests
{
    public class TasksControllerTests
    {
        // Helper method to create a clean, isolated in-memory database context for each test
        private AppDbContext GetDatabaseContext()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            var databaseContext = new AppDbContext(options);
            databaseContext.Database.EnsureCreated();
            return databaseContext;
        }

        [Fact]
        public async Task GetTasks_ReturnsAllTasks()
        {
            var context = GetDatabaseContext();
            context.Tasks.Add(new TaskItem { Id = 1, Title = "Test Task 1", Description = "Desc 1" });
            context.Tasks.Add(new TaskItem { Id = 2, Title = "Test Task 2", Description = "Desc 2" });
            await context.SaveChangesAsync();

            var controller = new TasksController(context);

            var result = await controller.GetTasks(null);

            var actionResult = Assert.IsType<ActionResult<IEnumerable<TaskItem>>>(result);
            var returnValue = Assert.IsAssignableFrom<IEnumerable<TaskItem>>(actionResult.Value);
            Assert.Equal(2, returnValue.Count());
        }

        [Fact]
        public async Task CreateTask_AddsTaskToDatabase()
        {
            var context = GetDatabaseContext();
            var controller = new TasksController(context);
            var newTask = new TaskItem { Id = 3, Title = "New Task", Description = "Testing Post" };

            var result = await controller.CreateTask(newTask);

            var actionResult = Assert.IsType<ActionResult<TaskItem>>(result);
            var createdAtActionResult = Assert.IsType<CreatedAtActionResult>(actionResult.Result);
            var returnValue = Assert.IsType<TaskItem>(createdAtActionResult.Value);

            Assert.Equal("New Task", returnValue.Title);
            Assert.Equal(1, await context.Tasks.CountAsync());
        }

        [Fact]
        public async Task DeleteTask_RemovesTask_WhenTaskExists()
        {
            var context = GetDatabaseContext();
            var targetTask = new TaskItem { Id = 5, Title = "To Delete", Description = "Will be deleted" };
            context.Tasks.Add(targetTask);
            await context.SaveChangesAsync();

            var controller = new TasksController(context);

            var result = await controller.DeleteTask(5);

            Assert.IsType<NoContentResult>(result);
            Assert.Equal(0, await context.Tasks.CountAsync());
        }
    }
}