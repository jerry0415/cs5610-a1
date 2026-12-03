"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import PeopleTable from "../Table";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = params.cid ?? "RS101";
  const [users, setUsers] = useState<any[]>([]);

  const fetchUsers = async () => {
    try {
      const enrolled = await client.findUsersForCourse(cid);
      setUsers((enrolled ?? []).filter((user: any) => user?._id));
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const enrolled = await client.findUsersForCourse(cid);
        if (!cancelled) {
          setUsers((enrolled ?? []).filter((user: any) => user?._id));
        }
      } catch {
        if (!cancelled) setUsers([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [cid]);

  return <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />;
}
