import os
import glob
import subprocess
import yaml

def get_latest_state():
    # Potential locations for the experiments folder
    potential_dirs = [
        'experiments/train_ESRGAN_x4_Lumina/training_states',
        '.venv/Lib/site-packages/experiments/train_ESRGAN_x4_Lumina/training_states',
        'experiments/train_ESRGAN_x4_DIV2K/training_states'
    ]
    
    for state_dir in potential_dirs:
        if os.path.exists(state_dir):
            states = glob.glob(os.path.join(state_dir, '*.state'))
            if states:
                # Get the latest state based on the iteration number in the filename
                # Filename is usually something like '90000.state'
                return max(states, key=lambda x: int(os.path.basename(x).split('.')[0]))
    
    return None

def main():
    config_path = 'training/configs/train_esrgan.yml'
    latest_state = get_latest_state()
    
    # Load config
    with open(config_path, 'r') as f:
        config = yaml.safe_load(f)
    
    if latest_state:
        print(f"🔄 Auto-detected latest state: {latest_state}")
        # Ensure path uses forward slashes for cross-platform compatibility in YAML
        config['path']['resume_state'] = latest_state.replace('\\', '/')
    else:
        print("🚀 No previous state found. Starting fresh training!")
        config['path']['resume_state'] = None

    # Save the updated config
    with open(config_path, 'w') as f:
        yaml.dump(config, f, default_flow_style=False)

    # Launch training
    # Use the local venv python
    python_exe = os.path.join(".venv", "Scripts", "python.exe")
    cmd = [python_exe, "-m", "basicsr.train", "-opt", config_path]
    
    print(f"🎬 Launching: {' '.join(cmd)}")
    subprocess.run(cmd)

if __name__ == "__main__":
    main()
