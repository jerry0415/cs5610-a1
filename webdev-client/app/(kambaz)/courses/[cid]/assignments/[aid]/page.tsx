"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  emptyAssignment,
  useAssignmentsStore,
  type Assignment,
} from "../../../../store/assignmentsStore";
import * as client from "../../../client";

export default function AssignmentEditor() {
  const { cid, aid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const assignmentId = typeof aid === "string" ? aid : "";
  const router = useRouter();

  const assignments = useAssignmentsStore((state) => state.assignments);
  const setAssignments = useAssignmentsStore((state) => state.setAssignments);

  // Our working copy of the assignment
  const [assignment, setAssignment] = useState<Assignment>(emptyAssignment);

  const reload = async () => {
    setAssignments(await client.findAssignmentsForCourse(courseId));
  };

  useEffect(() => {
    reload();
  }, [courseId]);

  useEffect(() => {
    // Populate the assignment to be edited
    const found = assignments.find((a) => a._id === assignmentId);
    if (found) setAssignment(found);
  }, [assignments, assignmentId]);

  const onUpdateAssignment = async () => {
    // New attr merged into the existing assignment
    await client.updateAssignment(assignment);
    await reload();
    router.push(`/courses/${courseId}/assignments`);
  };

  return (
    <div id="wd-assignments-editor">
      <label htmlFor="wd-name">Assignment Name</label>
      <input
        id="wd-name"
        value={assignment.title}
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />
      <br />
      <br />
      <textarea
        id="wd-description"
        value={assignment.description}
        onChange={(e) =>
          setAssignment({ ...assignment, description: e.target.value })
        }
        rows={8}
        className="w-full"
      />
      <br />
      <table>
        <tbody>
          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-points">Points</label>
            </td>
            <td>
              <input
                id="wd-points"
                type="number"
                value={assignment.points}
                onChange={(e) =>
                  setAssignment({
                    ...assignment,
                    points: Number(e.target.value),
                  })
                }
              />
            </td>
          </tr>
          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-due-date">Due</label>
            </td>
            <td>
              <input
                type="date"
                id="wd-due-date"
                value={assignment.due}
                onChange={(e) =>
                  setAssignment({ ...assignment, due: e.target.value })
                }
              />
            </td>
          </tr>
          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-available-from">Available from</label>
            </td>
            <td>
              <input
                type="date"
                id="wd-available-from"
                value={assignment.available}
                onChange={(e) =>
                  setAssignment({ ...assignment, available: e.target.value })
                }
              />
            </td>
          </tr>
        </tbody>
      </table>
      <br />
      <Link href={`/courses/${courseId}/assignments`} id="wd-cancel">
        Cancel
      </Link>{" "}
      <button type="button" id="wd-save" onClick={onUpdateAssignment}>
        Save
      </button>
    </div>
  );
}
