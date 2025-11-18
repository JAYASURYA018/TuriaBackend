const request = require("supertest");
const app = require("../src/app");
const mongoose = require("mongoose");
const Client = require("../src/models/Client");

const mongoTestUri = process.env.MONGO_URI_TEST || "mongodb://127.0.0.1:27017/turia_assignment_test";

beforeAll(async () => {
  await mongoose.connect(mongoTestUri);
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
});

afterEach(async () => {
  await Client.deleteMany({});
});

test("create, read, update, delete client", async () => {
  const create = await request(app).post("/api/clients").send({
    businessName: "Test Co",
    contactName: "Alice",
    gstin: "29AAACT4054A1ZN",
    state: "Karnataka"
  });
  expect(create.status).toBe(201);
  const id = create.body.client._id;

  const get = await request(app).get(`/api/clients/${id}`).expect(200);
  expect(get.body.client.businessName).toBe("Test Co");

  const update = await request(app).put(`/api/clients/${id}`).send({ contactName: "Bob" }).expect(200);
  expect(update.body.client.contactName).toBe("Bob");

  await request(app).delete(`/api/clients/${id}`).expect(200);
});
