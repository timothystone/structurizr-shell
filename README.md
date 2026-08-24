# Structurizr Shell

> The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", 
> "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", 
> "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document 
> are to be interpreted as described in BCP 14 [RFC2119](https://www.rfc-editor.org/rfc/rfc2119) [RFC8174](https://www.rfc-editor.org/rfc/rfc8174.txt) when, 
> and only when, they appear in all capitals, as shown here.

Structurizr Shell started in 2022 as a project to leverage Structurizr in rendering C4 architectural diagrams from project Git repositories and support Diagrams as Code.

C4 diagrams live closer to the project code. This enables software engineers and architects to "stay in the flow," removing the "swivel chair" of moving into new applications or "documentation wells" that never get updated. 

C4 diagrams are Spec Driven Development friendly.

`structurizr`-shell, this tool, SHOULD be copied to your executable path to launch Structurizr, the web tooling, for rendering C4 DSL.

## Quickstart

```shell
cp structurizr to/location/on/executable/path # echo $PATH, pick a favorite
cd project/clone/or/fork
```

`structurizr` will create a workspace to start editing.

```shell
cd docs # in the clone or fork
structurizr
```

This will create a `.structurizr` metadata folder (see note below) and `workspace.dsl` file. Go to `localhost:8080` to view the diagram, and edit the `workspace.dsl` for live updates.

To organize diagrams, consider `docs/c4`. Use the `-w | --workspace` command to load from a folder, or create a new workspace from scratch.

```shell
structurizr -w docs/c4 # creates new workspace at docs/c4/workspace.dsl ready for editing
# OR
structurizr -w docs/c4/foo # open an existing workspace, docs/c4/foo/workspace.dsl, for editing
# OR
structurizr -w docs/c4/foo -f bar # creates or opens a workspace, c4/foo/bar.dsl, for editing
```

Navigate to `localhost:8080`

>>> [!note] `.structurizr` metadata
This folder is safe to add to your Git exclusions (`.gitignore`) file.

It is a set of metadata with a high-churn rate that will result in unnecessary `chore` commits or noise in any changeset when not excluded.

`echo '**/.structurizr' >> .gitignore` should do it.
>>>

## Version note

Structurizr recently refactored its stack in Structurizr vNext.

`structurizr`-shell will soon support Structurizr vNext. 1.x.x of this project will get patches, but is pinned to the last release of Structurizr Lite, `docker.io/structurizr/lite:2025.11.08`. `latest` is a no-op release that will exit with a console message to update.

ACD recommends upgrading to vNext. All the same support for diagramming, but without support for documentation and ADRs in the web application.

## Usage

```shell
Usage:
	structurizr <-w | --workspace WORKSPACE_PATH> [-f | --file <workspace_file>] [-t | --tag <container-tag>] [-d | --dir <path>] [-p | --port <port>] [--logs] [--stop] [-V] [-h | --help]
	-w, --workspace <workspace_path>
		No default. Sets STRUCTURIZR_WORKSPACE_PATH environment for Docker Container, i.e., -w c4/foo creates a workspace.dsl at c4/foo/workspace.dsl
	-f, --file <workspace_file>
		Defaults to "workspace" (no extension). Sets STRUCTURIZR_WORKSPACE_FILENAME environment for Docker Container.
	-t, --tag <container-tag> default is "2025.11.08".
	-d, --dir <path> is mounted to the container at /usr/local/structurizr.
		This might be $(pwd) or a directory external to the project.
		The [path] should have a workspace and .structurizr folder.
		Provides a different file defining the workspace, i.e., ${workspace_file}.dsl
	-p, --port <port> default is 8080. if in use, pick another available port.
	--logs shows the logs for last started Structurizr Lite container. See /tmp/structurizr_container_id.
	--stops the last started Structurizr Lite container. See /tmp/structurizr_container_id.
	-V, --version show the current version.
	-h, --help this message
```

