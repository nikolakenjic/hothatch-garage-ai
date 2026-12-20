import request from 'supertest';
import {describe, expect, it} from 'vitest';
import app from '../../../app';
import {signAccessToken} from '../../../utils/token';
import {User} from '../../auth/user.model';

describe('password availability in account settings', () => {
    it.each([
        {method: 'password', passwordHash: 'test-hash', googleSub: undefined, expected: true},
        {method: 'Google only', passwordHash: undefined, googleSub: 'test-sub', expected: false},
        {method: 'both', passwordHash: 'test-hash', googleSub: 'test-sub', expected: true},
    ])('keeps the correct flag for $method after edits', async ({
        passwordHash, googleSub, expected,
    }) => {
        const user = await User.create({
            email: 'settings@example.com',
            username: 'garage_test',
            isEmailVerified: true,
            passwordHash,
            googleSub,
        });
        const cookie = `accessToken=${signAccessToken(user._id.toString())}`;
        const api = request(app);
        const responses = [
            await api.get('/api/v1/auth/me').set('Cookie', cookie),
            await api.patch('/api/v1/users/me/profile')
                .set('Cookie', cookie)
                .send({displayName: 'My garage'}),
            await api.patch('/api/v1/users/me/settings')
                .set('Cookie', cookie)
                .send({preferences: {theme: 'dark'}}),
        ];

        for (const response of responses) {
            expect(response.status).toBe(200);
            expect(response.body.user.canChangePassword).toBe(expected);
            expect(response.body.user).not.toHaveProperty('passwordHash');
            expect(response.body.user).not.toHaveProperty('googleSub');
        }

        const profile = await api.get('/api/v1/users/garage_test');
        expect(profile.status).toBe(200);
        expect(profile.body.profile).not.toHaveProperty('canChangePassword');
        expect(profile.body.profile).not.toHaveProperty('passwordHash');
        expect(profile.body.profile).not.toHaveProperty('googleSub');
    });
});
