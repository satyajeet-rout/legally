// components/RecentUploads.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Clock } from 'lucide-react';

const uploads = [
  { name: 'Contract_V1.pdf', date: '2 hours ago', size: '2.1 MB' },
  { name: 'Client_NDA.docx', date: '5 hours ago', size: '124 KB' },
  { name: 'Invoice_2025.pdf', date: '1 day ago', size: '890 KB' },
];

export function RecentUploads() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Recent Uploads
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead>Size</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {uploads.map((file) => (
              <TableRow key={file.name}>
                <TableCell className="font-medium">{file.name}</TableCell>
                <TableCell className="text-slate-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {file.date}
                  </div>
                </TableCell>
                <TableCell className="text-slate-600">{file.size}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}