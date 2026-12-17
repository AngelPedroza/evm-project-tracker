import { ApiError } from './ApiError';
import { apiConfig } from './config';
import { httpClient } from './httpClient';

type FakeResponse = {
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
};

const fetchMock = jest.fn<Promise<FakeResponse>, [string, RequestInit]>();

function respondWith(status: number, body?: unknown): void {
  fetchMock.mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  });
}

describe('httpClient', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });

  it('returns the JSON body of a 200 response', async () => {
    const projects = [{ id: 'p1', name: 'Portal de clientes' }];
    respondWith(200, projects);

    const result = await httpClient.get('/projects');

    expect(result).toEqual(projects);
    expect(fetchMock).toHaveBeenCalledWith(
      `${apiConfig.baseUrl}/projects`,
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('returns nothing for a 204 response and sends the body as JSON', async () => {
    const input = { name: 'API de proyectos y actividades' };
    respondWith(204);

    const result = await httpClient.patch('/projects/p1/activities/a1', input);

    expect(result).toBeUndefined();
    expect(fetchMock.mock.calls[0][1].body).toBe(JSON.stringify(input));
  });

  it('turns a 400 response into an ApiError with the field errors', async () => {
    const fieldErrors = [{ field: 'endDate', message: 'endDate must be after startDate' }];
    respondWith(400, { statusCode: 400, message: 'Validation failed', errors: fieldErrors });

    const error = await httpClient.post('/projects', {}).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      statusCode: 400,
      message: 'Validation failed',
      errors: fieldErrors,
      isNetworkError: false,
    });
  });
});
