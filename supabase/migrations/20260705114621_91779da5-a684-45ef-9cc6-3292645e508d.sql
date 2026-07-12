
CREATE POLICY "Public can read project photos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'project-photos');
CREATE POLICY "Authenticated can upload project photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'project-photos');
CREATE POLICY "Authenticated can update project photos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'project-photos');
CREATE POLICY "Authenticated can delete project photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'project-photos');
