"use client";

import * as React from "react";

import { authHydrated } from "@/features/auth/auth-slice";
import { useMeQuery } from "@/services/auth/auth-api";
import { useAppDispatch } from "@/store/hooks";

export function AuthHydrator() {
  const dispatch = useAppDispatch();
  const { data, isSuccess, isError } = useMeQuery();

  React.useEffect(() => {
    if (isSuccess) dispatch(authHydrated({ user: data.user }));
    if (isError) dispatch(authHydrated({ user: null }));
  }, [data, dispatch, isError, isSuccess]);

  return null;
}

