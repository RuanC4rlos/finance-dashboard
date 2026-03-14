"use client";

import { useTheme } from "next-themes";
import { useTransactionStore } from "@/store/useTransactionStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Trash2, Download } from "lucide-react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { clearAllData, transactions } = useTransactionStore();

  const handleClearData = () => {
    if (window.confirm("Tem certeza que deseja apagar todos os dados? Esta ação não pode ser desfeita.")) {
      clearAllData();
      toast.success("Todos os dados foram apagados com sucesso.");
    }
  };

  const handleExportData = () => {
    if (transactions.length === 0) {
      toast.error("Nenhum dado para exportar.");
      return;
    }

    const headers = ["ID", "Data", "Descrição", "Categoria", "Tipo", "Valor"];
    const csvRows = [headers.join(",")];
    
    transactions.forEach(t => {
      const amount = t.amount.toString().replace('.', ',');
      const type = t.type === 'Receita' || (t.type as string) === 'INCOME' ? 'Receita' : 'Despesa';
      const cleanDesc = t.description.replace(/"/g, '""');
      const cleanCat = t.category.replace(/"/g, '""');
      const row = [t.id, t.date, `"${cleanDesc}"`, `"${cleanCat}"`, type, amount];
      csvRows.push(row.join(","));
    });

    const csvString = csvRows.join("\n");
    const blob = new Blob(["\uFEFF" + csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    let linkElement = document.createElement("a");
    linkElement.setAttribute("href", url);
    linkElement.setAttribute("download", "findash-planilha.csv");
    linkElement.click();
    toast.success("Planilha exportada com sucesso.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Configurações</h2>
        <p className="text-muted-foreground">Gerencie suas preferências e dados.</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Aparência</CardTitle>
            <CardDescription>Personalize o tema do seu dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button variant={theme === "light" ? "default" : "outline"} onClick={() => setTheme("light")}>Claro</Button>
            <Button variant={theme === "dark" ? "default" : "outline"} onClick={() => setTheme("dark")}>Escuro</Button>
            <Button variant={theme === "system" ? "default" : "outline"} onClick={() => setTheme("system")}>Sistema</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gerenciamento de Dados</CardTitle>
            <CardDescription>Exporte seus dados para planilha ou apague tudo (persistido localmente).</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" onClick={handleExportData}>
              <Download className="mr-2 h-4 w-4" /> Exportar para Planilhas
            </Button>
            <Button variant="destructive" onClick={handleClearData}>
              <Trash2 className="mr-2 h-4 w-4" /> Limpar Todos os Dados
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
