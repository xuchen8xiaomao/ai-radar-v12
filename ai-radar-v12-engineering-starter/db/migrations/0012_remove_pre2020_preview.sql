-- Scope cleanup: keep the timeline focused on the 2020+ LLM/agent era.
-- Fresh installs never receive this provisional pre-2020 preview row from the final 0010; this removes it from databases that applied the draft.
DELETE FROM kg_entry_attributes WHERE entry_id = 'kg-f-0071e48609dfd9e6a2f62b99';
DELETE FROM kg_entries WHERE id = 'kg-f-0071e48609dfd9e6a2f62b99';
