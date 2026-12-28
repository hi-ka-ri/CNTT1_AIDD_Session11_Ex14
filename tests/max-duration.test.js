import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

test('đặt buổi đúng 180 phút (09:00–12:00) được chấp nhận và lưu vào CSDL', async () => {
  const response = await app.book({
    date: '2099-07-01',
    startTime: '09:00',
    endTime: '12:00',
    title: 'Họp đúng 180 phút',
  });
  assert.equal(response.status, 201);
  const saved = (await app.listBookings()).find((item) => item.title === 'Họp đúng 180 phút');
  assert.ok(saved);
  assert.equal(saved.status, 'booked');
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '12:00');
});

test('đặt buổi quá 180 phút (09:00–12:01) bị từ chối 400 và không lưu vào CSDL', async () => {
  const response = await app.book({
    date: '2099-07-02',
    startTime: '09:00',
    endTime: '12:01',
    title: 'Họp quá 180 phút',
  });
  assert.equal(response.status, 400);
  assert.equal(typeof response.body.error, 'string');
  assert.ok(response.body.error.trim().length > 0);
  const matches = (await app.listBookings()).filter((item) => item.title === 'Họp quá 180 phút');
  assert.equal(matches.length, 0);
});

test('đặt lặp hằng tuần quá 180 phút (08:00–11:30, 2 tuần) bị từ chối 400 và không lưu buổi nào', async () => {
  const response = await app.book({
    date: '2099-07-03',
    startTime: '08:00',
    endTime: '11:30',
    title: 'Họp lặp quá 180 phút',
    repeatWeekly: true,
    weeks: 2,
  });
  assert.equal(response.status, 400);
  assert.equal(typeof response.body.error, 'string');
  assert.ok(response.body.error.trim().length > 0);
  const matches = (await app.listBookings()).filter((item) => item.title === 'Họp lặp quá 180 phút');
  assert.equal(matches.length, 0);
});
