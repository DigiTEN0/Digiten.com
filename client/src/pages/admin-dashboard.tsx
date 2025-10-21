import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Search, LogOut, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Submission } from "@shared/schema";

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: submissions, isLoading } = useQuery<Submission[]>({
    queryKey: ["/api/admin/submissions"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await fetch(`/api/admin/submissions/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Failed to update status');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/submissions"] });
      toast({
        title: "Status updated",
        description: "Submission status has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update status. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredSubmissions = submissions?.filter((sub) => {
    const search = searchTerm.toLowerCase();
    return (
      sub.businessName.toLowerCase().includes(search) ||
      sub.email.toLowerCase().includes(search) ||
      sub.phone.toLowerCase().includes(search) ||
      sub.templateName.toLowerCase().includes(search)
    );
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "signed":
        return "default";
      case "cancelled":
        return "destructive";
      case "in-progress":
        return "outline";
      case "completed":
        return "default";
      default:
        return "secondary";
    }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src="https://www.digiten.nl/wp-content/uploads/2024/10/Digiten.svg" 
              alt="Digiten" 
              className="h-8"
              data-testid="img-logo-dashboard"
            />
            <h1 className="text-xl font-bold" data-testid="text-dashboard-title">Admin Dashboard</h1>
          </div>
          <Button variant="ghost" data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Submissions</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-total-submissions">
                {submissions?.length || 0}
              </CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Pending Review</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-pending-submissions">
                {submissions?.filter(s => s.status === "pending").length || 0}
              </CardTitle>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Average Monthly Value</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-average-value">
                ${submissions?.length ? Math.round(submissions.reduce((sum, s) => sum + s.monthlyTotal, 0) / submissions.length) : 0}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
        
        {/* Submissions Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <CardTitle data-testid="text-submissions-table-title">Client Submissions</CardTitle>
                <CardDescription>View and manage all client orders</CardDescription>
              </div>
              
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search submissions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                  data-testid="input-search-submissions"
                />
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground" data-testid="text-loading">Loading submissions...</p>
              </div>
            ) : filteredSubmissions?.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground" data-testid="text-no-submissions">
                  {searchTerm ? "No submissions match your search" : "No submissions yet"}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Business Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Template</TableHead>
                      <TableHead>Monthly</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions?.map((submission) => (
                      <TableRow key={submission.id} data-testid={`row-submission-${submission.id}`}>
                        <TableCell className="text-sm">
                          {new Date(submission.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="font-medium" data-testid={`text-business-name-${submission.id}`}>
                          {submission.businessName}
                        </TableCell>
                        <TableCell className="text-sm">
                          <div>{submission.email}</div>
                          <div className="text-muted-foreground">{submission.phone}</div>
                        </TableCell>
                        <TableCell className="text-sm" data-testid={`text-template-${submission.id}`}>
                          {submission.templateName}
                        </TableCell>
                        <TableCell className="font-semibold" data-testid={`text-monthly-${submission.id}`}>
                          ${submission.monthlyTotal}/mo
                        </TableCell>
                        <TableCell>
                          <Select
                            value={submission.status}
                            onValueChange={(value) => handleStatusChange(submission.id, value)}
                          >
                            <SelectTrigger className="w-[140px]">
                              <SelectValue>
                                <Badge variant={getStatusColor(submission.status)} data-testid={`badge-status-${submission.id}`}>
                                  {submission.status}
                                </Badge>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="signed">Signed</SelectItem>
                              <SelectItem value="in-progress">In Progress</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedSubmission(submission)}
                            data-testid={`button-view-details-${submission.id}`}
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      
      {/* Detail Modal */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" data-testid="dialog-submission-details">
          <DialogHeader>
            <DialogTitle data-testid="text-modal-title">Submission Details</DialogTitle>
            <DialogDescription data-testid="text-modal-description">
              Complete information for {selectedSubmission?.businessName}
            </DialogDescription>
          </DialogHeader>
          
          {selectedSubmission && (
            <div className="space-y-6">
              {/* Business Info */}
              <div className="space-y-3">
                <h3 className="font-semibold">Business Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Business Name</p>
                    <p className="font-medium" data-testid="text-detail-business-name">{selectedSubmission.businessName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium" data-testid="text-detail-email">{selectedSubmission.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Phone</p>
                    <p className="font-medium" data-testid="text-detail-phone">{selectedSubmission.phone}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Domain</p>
                    <p className="font-medium" data-testid="text-detail-domain">{selectedSubmission.domainName}</p>
                  </div>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Address</p>
                  <p className="font-medium text-sm" data-testid="text-detail-address">{selectedSubmission.address}</p>
                </div>
              </div>
              
              {/* Template */}
              <div className="space-y-2">
                <h3 className="font-semibold">Selected Template</h3>
                <p className="text-sm" data-testid="text-detail-template">{selectedSubmission.templateName}</p>
              </div>
              
              {/* Logo */}
              <div className="space-y-2">
                <h3 className="font-semibold">Logo</h3>
                {selectedSubmission.logoUrl ? (
                  <img src={selectedSubmission.logoUrl} alt="Logo" className="w-24 h-24 object-contain border border-border rounded" />
                ) : selectedSubmission.needsLogoDesign ? (
                  <Badge variant="secondary">Logo Design Service Requested ($150)</Badge>
                ) : (
                  <p className="text-sm text-muted-foreground">No logo provided</p>
                )}
              </div>
              
              {/* Features */}
              <div className="space-y-2">
                <h3 className="font-semibold">Selected Features</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Website & Hosting ($50)</Badge>
                  <Badge variant="outline">Domain ($10)</Badge>
                  {selectedSubmission.includeMaintenance && <Badge variant="outline">Maintenance ($20)</Badge>}
                  {selectedSubmission.includeSeo && <Badge variant="outline">SEO ($15)</Badge>}
                  {selectedSubmission.includeLeadGen && <Badge variant="outline">Lead Gen ($10)</Badge>}
                  {selectedSubmission.includeGoogleBusiness && <Badge variant="outline">Google Business ($15)</Badge>}
                  {selectedSubmission.includeSocialMedia && <Badge variant="outline">Social Media ($10)</Badge>}
                  {selectedSubmission.includeReviewManagement && <Badge variant="outline">Reviews ($15)</Badge>}
                </div>
              </div>
              
              {/* Pricing */}
              <div className="space-y-2 pt-4 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Monthly Total:</span>
                  <span className="text-2xl font-bold" data-testid="text-detail-monthly-total">${selectedSubmission.monthlyTotal}/mo</span>
                </div>
                {selectedSubmission.oneTimeTotal !== null && selectedSubmission.oneTimeTotal > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">One-time Fees:</span>
                    <span className="text-xl font-bold" data-testid="text-detail-onetime-total">${selectedSubmission.oneTimeTotal}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
