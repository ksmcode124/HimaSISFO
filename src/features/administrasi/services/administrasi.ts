import { api } from "@/lib/services/api";
import {
  administrasi_hero_data,
  administrasi_link,
  administrasi_section,
  administrasi_step,
  blanko_item,
  mock_administrasi_hero,
  mock_administrasi_sections,
  mock_blanko_list,
} from "../data/mockAdministrasi";

export type {
  administrasi_hero_data,
  administrasi_link,
  administrasi_section,
  administrasi_step,
  blanko_item,
};

const use_api = false;

export const fetch_administrasi_hero = async (): Promise<administrasi_hero_data> => {
  if (use_api) {
    const { data } = await api.get<administrasi_hero_data>(
      "/api/display/administrasi/hero"
    );
    return data;
  }
  return mock_administrasi_hero;
};

export const fetch_administrasi_sections = async (): Promise<
  administrasi_section[]
> => {
  if (use_api) {
    const { data } = await api.get<administrasi_section[]>(
      "/api/display/administrasi"
    );
    return data;
  }
  return mock_administrasi_sections;
};

export const fetch_administrasi_by_slug = async (
  slug: string
): Promise<administrasi_section | undefined> => {
  if (use_api) {
    const { data } = await api.get<administrasi_section>(
      `/api/display/administrasi/${slug}`
    );
    return data;
  }
  return mock_administrasi_sections.find((section) => section.slug === slug);
};

export const fetch_blanko_list = async (): Promise<blanko_item[]> => {
  if (use_api) {
    const { data } = await api.get<blanko_item[]>(
      "/api/display/administrasi/blanko"
    );
    return data;
  }
  return mock_blanko_list;
};

export const get_administrasi_hero = (): administrasi_hero_data =>
  mock_administrasi_hero;

export const get_administrasi_sections = (): administrasi_section[] =>
  mock_administrasi_sections;

export const get_administrasi_by_slug = (
  slug: string
): administrasi_section | undefined =>
  mock_administrasi_sections.find((section) => section.slug === slug);

export const get_blanko_list = (): blanko_item[] => mock_blanko_list;
