import { useQuery } from "@tanstack/react-query";
import { api } from "../../services/api";

export type Wallet = {
  chipsBalance: number;
  dollarsBalance: number;
  pointsTotal: number;
};

export function useCasinoWallet() {
  return useQuery({
    queryKey: ["casino-wallet"],
    queryFn: async () => (await api.get<Wallet>("/casino/wallet")).data,
  });
}
