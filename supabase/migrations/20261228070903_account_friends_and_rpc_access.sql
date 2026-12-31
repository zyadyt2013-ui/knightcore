create table if not exists public.kc_friends (
  sender uuid not null references auth.users(id) on delete cascade,
  receiver uuid not null references auth.users(id) on delete cascade,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  constraint kc_friends_not_self check (sender <> receiver),
  primary key (sender, receiver)
);

create index if not exists kc_friends_receiver_idx on public.kc_friends (receiver);

alter table public.kc_friends enable row level security;

revoke all on table public.kc_friends from public, anon, authenticated;
grant select, insert, delete on table public.kc_friends to authenticated;
grant update (accepted) on table public.kc_friends to authenticated;

create policy "friends parties can select"
on public.kc_friends for select to authenticated
using ((select auth.uid()) = sender or (select auth.uid()) = receiver);

create policy "sender can request friendship"
on public.kc_friends for insert to authenticated
with check (
  (select auth.uid()) = sender
  and accepted = false
  and sender <> receiver
);

create policy "receiver can accept friendship"
on public.kc_friends for update to authenticated
using ((select auth.uid()) = receiver)
with check ((select auth.uid()) = receiver);

create policy "friends parties can delete"
on public.kc_friends for delete to authenticated
using ((select auth.uid()) = sender or (select auth.uid()) = receiver);

revoke execute on function public.kc_settle_elo(text, text) from public, anon;
grant execute on function public.kc_settle_elo(text, text) to authenticated;

alter policy "own files update" on storage.objects
with check (
  bucket_id = any (array['avatars'::text, 'backgrounds'::text])
  and (storage.foldername(name))[1] = ((select auth.uid()))::text
);
