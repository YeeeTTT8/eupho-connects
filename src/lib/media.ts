// Real work, referenced by Google Drive file id. The Drive folder is shared as
// "anyone with the link", so these load directly in the browser.
// Run `npm run media` to copy the images into public/media/ and self-host them.
// To swap a pick: replace the id (the long code in the file's Drive link).

export const driveThumb = (id: string, width = 1200) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
export const drivePlayer = (id: string) => `https://drive.google.com/file/d/${id}/preview`;

/** Cover image per client slug (an image id, or a video id whose poster frame is used). */
export const covers: Record<string, string> = {
  darsa: "1J9c4tfwHSK6fd3pgelYZmU03JSrJWXa0",
  "narayani-silks": "1jbDHHRpUlOMU4NgVGEeq84nmGMbh-5-U",
  "kings-pickle": "1pXRuUidtt1BeB_n-h6C_FtbgcNTlxLNZ",
  "rk-sweets": "1PFmepqnt_ls0i3EktuWnsmDc3gsW_J4R",
  "jubilee-arena": "1kAfHxFCf62RrB4CGkZR_H8qCZXL1-Vlh",
  "kk-swara": "1K548HI_7e1inN_pNHjxyryQ4DKgxzjUv",
  "logo-suite": "1CsZ5mh0j3hmdBE2HiSqlARI4pv-UFNUr",
};

export type Reel = { id: string; title: string; client: string; wide?: boolean };

export const reels: Reel[] = [
  { id: "1AxGZTF6gkGOGWjlfxtU8GhpDrbZalkwP", title: "Cinematic reel", client: "Darsa Fine Jewellery" },
  { id: "1pXRuUidtt1BeB_n-h6C_FtbgcNTlxLNZ", title: "Horlicks Mysore Pak", client: "Kings Pickle" },
  { id: "1kAfHxFCf62RrB4CGkZR_H8qCZXL1-Vlh", title: "Arena reel", client: "Jubilee Arena" },
  { id: "1HYruD7A9m8K6fuFxg3jj9GfVjUmflUhM", title: "Man Mitai Dabba", client: "Kings Pickle" },
  { id: "12ALWTuo_GNL3AKYFMzy6KbM-IOCAkro0", title: "Solar Shade", client: "Product reel" },
  { id: "1K548HI_7e1inN_pNHjxyryQ4DKgxzjUv", title: "Hospital tour", client: "KK Swara", wide: true },
];

export type Still = { id: string; caption: string; kind: "photo" | "design" | "logo" };

export const stills: Still[] = [
  { id: "1J9c4tfwHSK6fd3pgelYZmU03JSrJWXa0", caption: "Darsa Fine Jewellery · social post", kind: "design" },
  { id: "1PFmepqnt_ls0i3EktuWnsmDc3gsW_J4R", caption: "RK Sweets · box artwork", kind: "design" },
  { id: "1jbDHHRpUlOMU4NgVGEeq84nmGMbh-5-U", caption: "Narayani Silks · shoot", kind: "photo" },
  { id: "1TcFOVOu1eaqlyZtu4WaL7yTQOm54zy49", caption: "Darsa Fine Jewellery · sale reel", kind: "photo" },
  { id: "1klgvJORteiDCzKi1TCNcsFDXxrYZat3Z", caption: "RK Sweets · carry bag", kind: "design" },
  { id: "19-4xepQEtxN5WqE4trKbAJqvZVw6yC4j", caption: "Narayani Silks · shoot", kind: "photo" },
];

export const logoMarks: { id: string; name: string }[] = [
  { id: "1CsZ5mh0j3hmdBE2HiSqlARI4pv-UFNUr", name: "Paradise" },
  { id: "1Jme9p2tYKJyyMhfV7KJcPWTOF62KdSHO", name: "Kitchen" },
  { id: "13jMHzNJVNanBRpqNhhvhXk9A6kqGOyL7", name: "Bakers" },
  { id: "1hhGu1hH614Sf4JiW2KZqsVo-l4VoAeCT", name: "Cafe" },
  { id: "13r6WXVfz_d6Ri-zGIG6dcVGdIC6OGp4r", name: "Chinese Bandi" },
  { id: "1cC4WTOUJOLnKBv_AGab8QqL0mo4WG_JD", name: "Sweets" },
  { id: "1CQE4VDLXzKsX89Us9kIf9jpP3YVMQdB9", name: "Family Restaurant" },
  { id: "1ynvKwjumE6GW78ZTMy9MPUDISk3Zgt_0", name: "Hotel" },
  { id: "1hladEGZGcY67YMDVbbPmZpn6ILVcwiHh", name: "Mess" },
  { id: "1LmP4Higor59qty5BjT0w_SJO8BumxlXg", name: "Good Time" },
];

export const allImageIds = () =>
  Array.from(new Set([...Object.values(covers), ...reels.map((r) => r.id), ...stills.map((s) => s.id), ...logoMarks.map((l) => l.id)]));
