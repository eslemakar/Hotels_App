import type { FC } from "react";

import { usePlaces } from "../../utils/service";
import { useSearchParams } from "react-router-dom";
import { sortOptions } from "../../utils/constants";
const Filter: FC = () => {
  const { data } = usePlaces();
  const [searchParams, setSearchParams] = useSearchParams();
  //otellerin şehirlerinden bir dizi oluştur
  const locations = [...new Set(data?.map((i) => i.location) ?? [])];

  //urle paramtre ekler
  const handleChange = (name: string, value: string): void => {
    searchParams.set(name, value);
    setSearchParams(searchParams);
  };

  return (
    <form className="flex flex-col gap-4 lg:gap-10 lg:mt-15 lg:sticky lg:top-20">
      <div className="field">
        <label htmlFor="">Nereye Gitmek İstersiniz?</label>
        <select
          className="input"
          onChange={(e) => handleChange("location", e.target.value)}
        >
          {locations?.map((i) => (
            <option value={i}>{i}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="">Konaklama yeri adına göre arama yapınız </label>
        <input
          type="text"
          placeholder="örn: Seaside villa"
          className="input"
          value={searchParams.get("title") || ""}
          onChange={(e) => handleChange("title", e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="">Sıralama Ölçütü</label>
        <select
          className="input"
          onChange={(e) => handleChange("order", e.target.value)}
        >
          {sortOptions.map((i) => (
            <option value={i.value}>{i.label} </option>
          ))}
        </select>
      </div>
      <div className="flex justify-end">
        <button
          type="reset"
          onClick={() => setSearchParams({})}
          className="bg-blue-500 p-1 px-4 text-white rounded-md w-fit"
        >
          Filtreleri Temizle
        </button>
      </div>
    </form>
  );
};

export default Filter;
