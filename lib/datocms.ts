import { executeQuery } from "@datocms/cda-client";

interface DatoCMSRequestOptions {
  includeDrafts?: boolean;
}

export const performRequest = async (
  query: string,
  options: DatoCMSRequestOptions = {}
) => {
  const token = process.env.API_TOKEN;
  const environment = process.env.API_ENVIRONMENT;
  if (!token) {
    throw new Error("API_TOKEN is not set");
  }
  if (!environment) {
    throw new Error("API_ENVIRONMENT is not set");
  }

  return executeQuery(query, {
    ...options,
    token,
    environment,
  });
};