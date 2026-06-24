import { test, expect } from '@playwright/test';
import { AuthService } from '../../services/api/auth.service.js';
import { BookingService } from '../../services/api/booking.service.js';
import { bookingData } from '../../test-data/booking-data.js';

test('booking crud flow', async ({ request }) => {
  const authService = new AuthService(request);

  const bookingService = new BookingService(request);

  // AUTH
  const token = await authService.getToken();

  expect(token).toBeTruthy();

  // CREATE
  const createResponse =
    await bookingService.createBooking(
      bookingData.create
    );

  expect(createResponse.status()).toBe(200);

  const createBody =
    await createResponse.json();

  const bookingId =
    createBody.bookingid;

  expect(bookingId).toBeTruthy();

  // READ
  const getResponse =
    await bookingService.getBooking(
      bookingId
    );

  expect(getResponse.status()).toBe(200);

  const booking =
    await getResponse.json();

  expect(booking.firstname)
    .toBe(bookingData.create.firstname);

    // UPDATE
  const updateResponse =
    await bookingService.updateBooking(
      bookingId,
      token,
      bookingData.update
    );

  expect(updateResponse.status()).toBe(200);

  const updatedBooking =
    await updateResponse.json();

  expect(updatedBooking.firstname)
    .toBe(bookingData.update.firstname);

    // DELETE
  const deleteResponse =
    await bookingService.deleteBooking(
      bookingId,
      token
    );

  expect(deleteResponse.status()).toBe(201);

  // VERIFY DELETE
  const deletedResponse =
    await bookingService.getBooking(
      bookingId
    );

  expect(deletedResponse.status())
    .toBe(404);
});