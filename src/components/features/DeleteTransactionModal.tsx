"use client";

import { AlertTriangle, Calendar, Tag } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Transaction } from "@/types";

interface DeleteTransactionModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  transaction: Transaction | null;
}

export function DeleteTransactionModal({
  isOpen,
  onOpenChange,
  onConfirm,
  transaction,
}: DeleteTransactionModalProps) {
  if (!transaction) return null;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  const isIncome = transaction.type === "Receita" || (transaction.type as string) === "INCOME";

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-full max-w-md p-0 overflow-hidden border-destructive/20 shadow-lg shadow-destructive/10">
        <div className="bg-destructive/10 p-6 flex flex-col items-center justify-center border-b border-destructive/10">
          <div className="h-12 w-12 rounded-full bg-destructive/20 flex items-center justify-center mb-4 ring-8 ring-destructive/5">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <AlertDialogHeader className="text-center space-y-2">
            <AlertDialogTitle className="text-xl font-bold mx-auto text-foreground">
              Excluir transação?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-muted-foreground">
              Tem certeza que deseja excluir esta transação? Esta ação{" "}
              <strong className="text-foreground">não poderá ser desfeita</strong>.
            </AlertDialogDescription>
          </AlertDialogHeader>
        </div>

        <div className="p-6 bg-card">
          <div className="bg-muted/50 rounded-lg p-4 mb-6 border border-border/50">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-foreground line-clamp-1">{transaction.description}</p>
                <div className="flex items-center text-xs text-muted-foreground mt-1 gap-3">
                  <span className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {format(new Date(transaction.date), "dd/MM/yyyy", { locale: ptBR })}
                  </span>
                  <span className="flex items-center">
                    <Tag className="h-3 w-3 mr-1" />
                    {transaction.category}
                  </span>
                </div>
              </div>
              <div className={`font-bold whitespace-nowrap ${isIncome ? 'text-green-500' : 'text-red-500'}`}>
                {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
              </div>
            </div>
          </div>

          <AlertDialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
            <AlertDialogCancel className="mt-0 sm:mt-0">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={onConfirm}
            >
              Sim, excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
