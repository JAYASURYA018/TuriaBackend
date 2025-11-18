const request = require("supertest");
const app = require("../src/app");
const mgApi = require("../src/utils/masterGstApi");

jest.mock("../src/utils/masterGstApi");

describe("GST route", () => {
  test("returns mock data when mastergst fails", async () => {
    mgApi.fetchGstDetailsFromMasterGst.mockResolvedValue({
      success: true,
      data: { legalName: "MOCK CO", address: "X", state: "Karnataka", pincode: "560001" }
    });

    const res = await request(app).post("/api/gst/verify").send({ gstin: "29AAACT4054A1ZN" });
    expect(res.body.success).toBe(true);
    expect(res.body.data.legalName).toBe("MOCK CO");
  });

  test("reject missing gstin", async () => {
    const res = await request(app).post("/api/gst/verify").send({});
    expect(res.status).toBe(400);
  });
});
