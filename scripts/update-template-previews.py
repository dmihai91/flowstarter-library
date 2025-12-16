#!/usr/bin/env python3
import re
import glob
import os

preview_dir = "/Users/dmpopescu/Documents/Projects/flowstarter/src/components/template-preview/previews"

# Patterns to replace with project data
replacements = [
    # Replace template IDs with projectData?.name
    (r"{'personal-brand-\d+'}", "{projectData?.name || 'Your Brand'}"),
    (r"{'local-business-\d+'}", "{projectData?.name || 'Your Business'}"),
    (r"{'saas-product-launch-\d+'}", "{projectData?.name || 'Your Product'}"),
    (r"{'saas-product-pro'}", "{projectData?.name || 'Your Product'}"),
    (r"{'local-business-pro'}", "{projectData?.name || 'Your Business'}"),
    (r"{'personal-brand-pro'}", "{projectData?.name || 'Your Brand'}"),
    
    # Replace common description patterns
    (r"{'A modern personal-brand-\d+ website built with Nex\"\"'} - [^<]+", 
     "{projectData?.description || 'Expert services to help you achieve your goals and build success.'}"),
    (r"{'A modern local-business-\d+ website built with Nex\"\"'} [^<]+",
     "{projectData?.description || 'Quality service and products that make a difference in your life.'}"),
    (r"{'A modern saas-product-launch-\d+ website built with Nex\"\"'} [^<]+",
     "{projectData?.description || 'Innovative solutions that transform the way you work and grow.'}"),
     
    # About section headers
    (r"About {'personal-brand-\d+'}", "About {projectData?.name || 'Us'}"),
    (r"About {'local-business-\d+'}", "About {projectData?.name || 'Us'}"),
    (r"About {'saas-product-launch-\d+'}", "About {projectData?.name || 'Us'}"),
]

def update_template(file_path):
    """Update a single template file with project data."""
    print(f"Processing {os.path.basename(file_path)}...")
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    original_content = content
    
    for pattern, replacement in replacements:
        content = re.sub(pattern, replacement, content)
    
    if content != original_content:
        with open(file_path, 'w') as f:
            f.write(content)
        print(f"  ✓ Updated {os.path.basename(file_path)}")
        return True
    else:
        print(f"  - No changes needed for {os.path.basename(file_path)}")
        return False

def main():
    # Get all template preview files
    template_files = glob.glob(os.path.join(preview_dir, "*.tsx"))
    template_files = [f for f in template_files if not f.endswith('.backup')]
    
    print(f"Found {len(template_files)} template files to process\n")
    
    updated_count = 0
    for file_path in sorted(template_files):
        if update_template(file_path):
            updated_count += 1
    
    print(f"\n✓ Updated {updated_count} template files")

if __name__ == "__main__":
    main()
