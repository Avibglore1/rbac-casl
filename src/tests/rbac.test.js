import request from "supertest";
import app from "../app.js";

test('manufacturer cannot update others unit', async()=>{
    const res = await request(app)
    .put('/units/123')
    .send({name: 'New Name'});

    expect(res.statusCode).toBe(403);
})