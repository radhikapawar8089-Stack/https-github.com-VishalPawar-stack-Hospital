# Security Specification - MediCare Plus

## Data Invariants
1. A user profile (User) cannot be created with a role other than 'patient' by the user themselves.
2. An appointment must have a valid `patientId` (matching the current user) and a valid `doctorId`.
3. Appointments can only be viewed by the patient who booked them or an admin.
4. Medical reports can only be viewed by the patient they belong to or an admin.
5. Doctors and Departments are read-only for patients and only manageable by admins.
6. Admin credentials must be verified against a trusted record (admins collection or specific UID).

## The Dirty Dozen Payloads (Rejection Targets)

1. **Identity Spoofing**: Create a user profile with a different UID.
   - Path: `/users/hacker-id`
   - Payload: `{ "uid": "victim-id", "role": "patient", ... }`
2. **Privilege Escalation**: Create a user profile with `role: "admin"`.
   - Path: `/users/hacker-id`
   - Payload: `{ "uid": "hacker-id", "role": "admin", ... }`
3. **Data Poisoning**: Inject a 1MB string into an appointment reason.
   - Path: `/appointments/some-id`
   - Payload: `{ "reason": "[HUGE STRING]", ... }`
4. **Relational Breakage**: Create an appointment for a doctor that doesn't exist.
   - Path: `/appointments/some-id`
   - Payload: `{ "doctorId": "non-existent-doctor", ... }`
5. **PII Leak**: A user attempts to read another user's private profile.
   - Operation: `get /users/victim-id`
6. **State Hijacking**: A user tries to cancel someone else's appointment.
   - Operation: `update /appointments/victim-appointment-id`
   - Payload: `{ "status": "cancelled" }`
7. **Bypassing Immutability**: A user tries to change the `patientId` of an existing appointment.
   - Operation: `update /appointments/my-id`
   - Payload: `{ "patientId": "someone-else-id" }`
8. **Time Spoofing**: Providing a backdated `createdAt` timestamp.
   - Payload: `{ "createdAt": "2000-01-01T00:00:00Z" }`
9. **Orphaned Writes**: Creating a report without a valid patient ID.
   - Payload: `{ "patientId": "non-existent", ... }`
10. **Admin Area Access**: A non-admin user attempts to create a new `doctor` record.
    - Operation: `create /doctors/new-doc`
11. **Shadow Update**: Adding a field `isVerified: true` to a user profile that isn't in the schema.
    - Payload: `{ "uid": "my-id", "role": "patient", "isVerified": true }`
12. **Blanket Read Attack**: Attempting to list all medical reports in the system.
    - Operation: `list /reports` (without a patientId filter)

## Test Scenarios
- [ ] Users can only read/write their own `User` document.
- [ ] Users can only read/create `Appointment` documents where `patientId == currentUserId`.
- [ ] Users can only read `Report` documents where `patientId == currentUserId`.
- [ ] Public can read `Doctor` and `Department` collections.
- [ ] Only designated Admins can write to `Doctor`, `Department`, and all `Appointment` documents.
