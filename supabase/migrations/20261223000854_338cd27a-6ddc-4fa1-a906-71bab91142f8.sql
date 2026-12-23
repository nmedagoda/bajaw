DROP POLICY IF EXISTS "Anyone can view songs" ON public.songs;
CREATE POLICY "Admins can view songs"
ON public.songs
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.user_role));

DROP POLICY IF EXISTS "Authenticated users can insert songs" ON public.songs;
CREATE POLICY "Admins can insert songs"
ON public.songs
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.user_role));

DROP POLICY IF EXISTS "Anyone can view performances" ON public.performances;
CREATE POLICY "Singers and admins can view performances"
ON public.performances
FOR SELECT
TO authenticated
USING (
  auth.uid() = singer_id
  OR public.has_role(auth.uid(), 'admin'::public.user_role)
);

DROP POLICY IF EXISTS "Authenticated users can upload audio files" ON storage.objects;
CREATE POLICY "Users can upload audio to their own folder"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'audio-uploads'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);

DROP POLICY IF EXISTS "Users can view audio they have access to" ON storage.objects;
CREATE POLICY "Users can view audio in their own folder"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'audio-files'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);

DROP POLICY IF EXISTS "Users can view videos" ON storage.objects;
CREATE POLICY "Users can view videos in their own folder"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'video-files'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);