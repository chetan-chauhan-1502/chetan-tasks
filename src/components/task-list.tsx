"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, roundHours } from "@/lib/utils";
import type { Task, TaskStatus } from "@/lib/types";

const statusVariant: Record<TaskStatus, "new" | "progress" | "complete"> = {
  New: "new",
  "In progress": "progress",
  Complete: "complete",
};

const pctOf = (t: Task) => (t.estimatedHours > 0 ? Math.min(100, (t.completedHours / t.estimatedHours) * 100) : 0);
const delay = (i: number) => ({ animationDelay: `${Math.min(i, 10) * 60}ms` });

interface Props {
  tasks: Task[];
  canEdit: boolean;
  onDelete: (task: Task) => void;
}

function Actions({ task, onDelete, className }: { task: Task; onDelete: (t: Task) => void; className?: string }) {
  return (
    <div className={className}>
      <Button size="sm" variant="outline" asChild>
        <Link href={`/tasks/${task.id}/edit`}>Edit</Link>
      </Button>
      <Button size="sm" variant="outline-destructive" onClick={() => onDelete(task)}>
        Delete
      </Button>
    </div>
  );
}

export function TaskList({ tasks, canEdit, onDelete }: Props) {
  return (
    <>
      {/* Tablet and desktop: table */}
      <div className="hidden overflow-hidden rounded-[20px] border bg-card shadow-soft md:block">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Est. hours</TableHead>
              <TableHead>Completed hours</TableHead>
              <TableHead>Status</TableHead>
              {canEdit && <TableHead>Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((t, i) => (
              <TableRow key={t.id} className="animate-rise" style={delay(i)}>
                <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(t.date)}</TableCell>
                <TableCell>
                  <Badge variant={t.type === "Bug" ? "bug" : "task"}>{t.type}</Badge>
                </TableCell>
                <TableCell>
                  <div className="font-bold">{t.title}</div>
                  {t.description && (
                    <div className="hidden max-w-[300px] truncate text-[13px] text-muted-foreground lg:block">{t.description}</div>
                  )}
                </TableCell>
                <TableCell>{roundHours(t.estimatedHours)} h</TableCell>
                <TableCell className="min-w-[110px]">
                  <small className="mb-1 block text-[12.5px] font-bold">{roundHours(t.completedHours)} h</small>
                  <Progress value={pctOf(t)} />
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[t.status]}>{t.status}</Badge>
                </TableCell>
                {canEdit && (
                  <TableCell>
                    <Actions task={t} onDelete={onDelete} className="flex gap-1.5" />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile: one card per task */}
      <div className="space-y-3 md:hidden">
        {tasks.map((t, i) => (
          <article key={t.id} className="animate-rise rounded-[20px] border bg-card p-4 shadow-soft" style={delay(i)}>
            <h3 className="text-base font-bold">{t.title}</h3>
            {t.description && <p className="mt-0.5 text-[13px] text-muted-foreground">{t.description}</p>}
            <dl className="mt-3 space-y-2 text-sm">
              <Row label="Date">
                <span className="text-muted-foreground">{formatDate(t.date)}</span>
              </Row>
              <Row label="Type">
                <Badge variant={t.type === "Bug" ? "bug" : "task"}>{t.type}</Badge>
              </Row>
              <Row label="Est. hours">{roundHours(t.estimatedHours)} h</Row>
              <Row label="Completed">
                <div className="w-1/2 text-right">
                  <small className="mb-1 block text-[12.5px] font-bold">{roundHours(t.completedHours)} h</small>
                  <Progress value={pctOf(t)} />
                </div>
              </Row>
              <Row label="Status">
                <Badge variant={statusVariant[t.status]}>{t.status}</Badge>
              </Row>
            </dl>
            {canEdit && <Actions task={t} onDelete={onDelete} className="mt-3 flex gap-2 [&>*]:flex-1" />}
          </article>
        ))}
      </div>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-[12.5px] font-semibold text-muted-foreground">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
