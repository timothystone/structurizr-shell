# Structurizr Shell

> The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", 
> "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", 
> "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document 
> are to be interpreted as described in BCP 14 [RFC2119](https://www.rfc-editor.org/rfc/rfc2119) [RFC8174](https://www.rfc-editor.org/rfc/rfc8174.txt) when, 
> and only when, they appear in all capitals, as shown here.

Structurizr Shell started in 2022 as a project to leverage Structurizr for rendering C4 architectural diagrams from project Git repositories, support Diagrams as Code.

C4 digrams live closer to the project code and this tool, copied to your executable path, could launch structurizr and render the C4 DSL for editing.

```shell
cp structurizr to/location/on/executable/path # echo $PATH, pick a favorite
cd directory/with/workspaces
structurizr -w workspace
```

Navigate to `localhost:8080`

## Usage

```shell
Usage:
	structurizr [-h | --help] [-t | --tag <container-tag>] [-d | --dir <path>] [-p | --port <port>] [-w | --workspace <workspace_path>] [-f | --file <workspace_file>] [--logs] [--stop]
	-d, --dir <path> is mounted to the container at /usr/local/structurizr.
		This might be $(pwd) or a directory external to the project.
		The [path] should have a workspace and .structurizr folder.
	-w, --workspace <workspace_path>
		No default. Sets STRUCTURIZR_WORKSPACE_PATH environment for Docker Container.
	-f, --file <workspace_file>
		Defaults to "workspace" (no extension). Sets STRUCTURIZR_WORKSPACE_FILENAME environment for Docker Container.
		Provides a different file defining the workspace, i.e., ${workspace_file}.dsl
	-p, --port <port> default is 8080. if in use, pick another available port.
	-t, --tag <container-tag> default is "latest".
	-V, --version show the current version.
	--logs shows the logs for last started Structurizr Lite container. See /tmp/structurizr_container_id.
	--stops the last started Structurizr Lite container. See /tmp/structurizr_container_id.
```

