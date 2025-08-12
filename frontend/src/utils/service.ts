import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "./api";
import type { PlaceData, PlacesResponse } from "../types";

export const usePlaces = (paramsObj?: any) => {
  return useQuery({
    queryKey: ["places", paramsObj],
    queryFn: () =>
      api
        .get<PlacesResponse>("/places", { params: paramsObj })
        .then((res) => res.data.places),

    retry: 3,
    retryDelay: 1000,
    staleTime: 0,
    //garbage collection
    gcTime: 300000,
  });
};

export const useCreatePlace = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationKey: ["create"],
    mutationFn: (body: PlaceData) => api.post("/places", body),
    onSuccess: (res) => {
      toast.success("Konaklama noktası oluşturuldu");
      navigate(`/`);
    },
    onError: (error) => {
      toast.error("Bir hata oluştu");
    },
  });
};


