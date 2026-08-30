import os
import subprocess
import time

def compress_videos():
    input_dir = "videos"
    output_dir = "public/videos"
    os.makedirs(output_dir, exist_ok=True)
    
    files = [f for f in os.listdir(input_dir) if f.endswith(".mp4")]
    print(f"Found {len(files)} videos to compress.")
    
    start_time = time.time()
    
    for idx, filename in enumerate(files):
        input_path = os.path.join(input_dir, filename)
        
        # Determine output filename (lowercase and clean)
        clean_name = filename.lower().replace(" ", "_")
        if clean_name.startswith("lv_0_"):
            clean_name = "lv_0_reels_vertical.mp4"
        elif "portfolio" in clean_name:
            clean_name = "showreel_main.mp4"
            
        output_path = os.path.join(output_dir, clean_name)
        print(f"\n[{idx+1}/{len(files)}] Compressing '{filename}' -> '{clean_name}'...")
        
        # Base ffmpeg command
        cmd = [
            "ffmpeg", "-y",
            "-i", input_path,
            "-vcodec", "libx264",
            "-crf", "24",
            "-preset", "medium",
            "-acodec", "aac",
            "-b:a", "128k"
        ]
        
        # Downscale 4K portrait reels to 1080p vertical
        if filename.startswith("lv_0_"):
            cmd.extend(["-vf", "scale=1080:1920"])
            
        cmd.append(output_path)
        
        try:
            subprocess.run(cmd, check=True)
            orig_size = os.path.getsize(input_path) / (1024 * 1024)
            new_size = os.path.getsize(output_path) / (1024 * 1024)
            print(f"Finished. Size: {orig_size:.2f} MB -> {new_size:.2f} MB ({new_size/orig_size*100:.1f}%)")
        except subprocess.CalledProcessError as e:
            print(f"Error compressing {filename}: {e}")
            
    end_time = time.time()
    print(f"\nAll videos compressed in {end_time - start_time:.2f} seconds.")

if __name__ == "__main__":
    compress_videos()
